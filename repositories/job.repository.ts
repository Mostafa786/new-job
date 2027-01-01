import { dbConnect } from "@/lib/db";
import { JobModel } from "@/lib/models/jobs.model";
import {Job} from "@/type";
import {jobsList} from "@/data/job";
import { createJobInput } from "@/services/jobs/job.validation";
import { Types } from "mongoose";

type JobLean = Omit<Job,"id"> & {_id:{toString():string};__v?:number
    createdAt: Date;
    updatedAt: Date;
}


// Mapper function to convert the JobLean to the Job type
function toJob(doc:JobLean):Job{
    const {_id, __v, ...rest} = doc;
    return {id:_id.toString(), ...rest};
}

export type JobsPaginationResult = {
    jobs: Job[];
    nextCursor: string | null;
    hasMore: boolean;
};

export async function createJob(job:createJobInput):Promise<Job>{
    await dbConnect();
    const newJob = await JobModel.create(job);
    return toJob(newJob);
}

export async function editJob(id:string,job:createJobInput):Promise<Job | null>{
    await dbConnect();
      const updatedJob = await JobModel.findByIdAndUpdate(
    id,
    { $set: job },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedJob) return null;
    return toJob(updatedJob);
}

export async function findJobs(numberOfJobs:number):Promise<Job[]>{
    await dbConnect();

    console.log("Database:", JobModel.db.name);
    console.log("Collection:", JobModel.collection.name);

    const jobs = typeof(numberOfJobs) === "object"? 
    await JobModel.find({}).lean<JobLean[]>():
    await JobModel.find({}).limit(numberOfJobs).lean<JobLean[]>();
    return jobs.map(toJob);
}

export async function findJobByID(jobID:string):Promise<Job | null>{
    await dbConnect();
    const job = await JobModel.findById(jobID).lean<JobLean>();
    return job ? toJob(job):null;
}

export async function findAllJobs(
    limit: number = 10,
    cursor?: string
): Promise<JobsPaginationResult> {

    await dbConnect();

    const filter = cursor
        ? {
            $or: [
                {
                    createdAt: {
                        $lt: new Date(cursor.split("_")[0])
                    }
                },
                {
                    createdAt: new Date(cursor.split("_")[0]),
                    _id: {
                        $lt: new Types.ObjectId(cursor.split("_")[1])
                    }
                }
            ]
        }
        : {};

    const jobs = await JobModel
        .find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .limit(limit + 1)
        .lean<JobLean[]>();

    const hasMore = jobs.length > limit;

    const selectedJobs = hasMore
        ? jobs.slice(0, limit)
        : jobs;

    const lastJob = selectedJobs[selectedJobs.length - 1];
    const nextCursor = hasMore && lastJob
        ? `${lastJob.createdAt.toISOString()}_${lastJob._id.toString()}`
        : null;

    return {
        jobs: selectedJobs.map(toJob),
        nextCursor,
        hasMore
    };
}

export async function deleteJob(jobID:string):Promise<boolean>{
    await dbConnect();
    const job = await JobModel.deleteOne({"_id":new Types.ObjectId(jobID)}).lean();
    console.log("the job on delete:",job.deletedCount);
    
    return job.deletedCount === 1?true:false;
}

export async function seedJob():Promise<Job[]>{
    await dbConnect();
    const jobs = await JobModel.insertMany(jobsList);
    return jobs.map((job:JobLean) => toJob(job));
}
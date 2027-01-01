import { applicationsList } from "@/data/application";
import { dbConnect } from "@/lib/db";
import { applicationModel } from "@/lib/models/application.model";
import { Application } from "@/type";

type ApplicationLean = Omit<Application,"id" | "appliedAgo"> & {
    _id:{toString():string};
    __v?:number
    appliedAgo: string | Date;
}


// Mapper function to convert the JobLean to the Job type
function toApplication(doc:ApplicationLean):Application{
    const {_id, __v, candidateId,jobId, appliedAgo,...rest} = doc;
    return {
        id:_id.toString(), 
        candidateId:candidateId.toString(),
        jobId:jobId.toString(),
        appliedAgo: appliedAgo instanceof Date 
        ? appliedAgo.toISOString().split("T")[0]
        :String(appliedAgo),
        ...rest
    };
}

// export async function createJob(job:createJobInput):Promise<Application>{
//     await dbConnect();
//     const newJob = await applicationModel.create(job);
//     return toApplication(newJob);
// }

// export async function editJob(id:string,job:createJobInput):Promise<Application | null>{
//     await dbConnect();
//       const updatedJob = await applicationModel.findByIdAndUpdate(
//     id,
//     { $set: job },
//     {
//       new: true,
//       runValidators: true,
//     }
//   );

//   if (!updatedJob) return null;
//     return toApplication(updatedJob);
// }

export async function findAllJobs(numberOfJobs:number | null):Promise<Application[]>{
    await dbConnect();

    console.log("Database:", applicationModel.db.name);
    console.log("Collection:", applicationModel.collection.name);

    const jobs = typeof(numberOfJobs) == "object"? 
    await applicationModel.find({}).lean<ApplicationLean[]>():
    await applicationModel.find({}).limit(numberOfJobs).lean<ApplicationLean[]>();
    return jobs.map(toApplication);
}

export async function findJobByID(jobID:string):Promise<Application | null>{
    await dbConnect();
    const job = await applicationModel.findById(jobID).lean<ApplicationLean>();
    return job ? toApplication(job):null;
}

export async function seedJob():Promise<Application[]>{
    await dbConnect();
    const jobs = await applicationModel.insertMany(applicationsList);
    return jobs.map((application:ApplicationLean) => toApplication(application));
}
import { Job } from "@/type";
import { createJobInput, createJobScheme } from "./job.validation";
import { jobsList } from "@/data/job";
import z from "zod";
import { createJob, editJob, deleteJob, findAllJobs, findJobByID, seedJob, findJobs } from "@/repositories/job.repository";
import { cacheLife, cacheTag, updateTag} from "next/cache";

type serviceResult<T> = 
  {success:true; data?:T} 
| {success:false; errors?:Record<string,string[]>; values?:Record<string,unknown>};

type serviceResultDelete = {success:boolean}

export type JobsPaginationResult = {
    jobs: Job[];
    nextCursor: string | null;
    hasMore: boolean;
};

export async function CreateJob(input:createJobInput):Promise<serviceResult<Job>>{
    const validated = createJobScheme.safeParse(input);
    if (!validated.success){
        return {success:false,errors:z.flattenError(validated.error).fieldErrors,values:input}
    }
    const newJob = await createJob(validated.data);
    // console.log("Job here :",validated);
    
    return {success:true,data:newJob};
}

export async function EditJob(input:createJobInput,id:string):Promise<serviceResult<Job>>{
    const validated = createJobScheme.safeParse(input);
    if (!validated.success){
        return {success:false,errors:z.flattenError(validated.error).fieldErrors,values:input}
    }
    const updateJob = await editJob(id,validated.data);
        if(!updateJob){
        return {success:false,errors:{message:["Job not Found"]}}
    }
    // console.log("Job here :",validated);
    return {success:true,data:updateJob};
}

export async function DeleteJob(id:string):Promise<serviceResultDelete>{
    const isDeleted = await deleteJob(id);
    if(isDeleted){
        return {success:false}
    }
    updateTag("jobs");
    updateTag(`job-${id}`);
    return {success:true}
}

// export async function GetJobs(numberOfJobs:number | null = null):Promise<serviceResult<Job[]>>{
//     const jobs = await findAllJobs(numberOfJobs);
//     if(!jobs){
//         return {success:false,errors:{message:["Jobs not found"]}}
//     }
//     return {success:true,data:jobs};
// }

export async function GetFourJobs(
  numberOfJobs: number = 4
): Promise<serviceResult<Job[]>> {

  async function getCachedJobs() {
    "use cache";

    cacheLife("hours");
    cacheTag("jobs");
    console.log("CACHE FUNCTION EXECUTED");

    return await findJobs(numberOfJobs);
  }
  console.log("findAllJobs EXECUTED:", numberOfJobs);

  const jobs = await getCachedJobs();

  if (!jobs){return {success: false,errors: { message: ["Jobs not found"] }};}

  return {success: true,data: jobs};
}

export async function GetJobs(
  limit: number = 10,
  cursor?: string
): Promise<serviceResult<JobsPaginationResult>> {

  async function getCachedJobs() {
    "use cache";

    cacheLife("hours");
    cacheTag("jobs");

    return await findAllJobs(limit, cursor);
  }

  const result = await getCachedJobs();

  if (!result) {
    return {
      success: false,
      errors: { message: ["Jobs not found"] }
    };
  }

  return {
    success: true,
    data: result
  };
}
export async function GetJob(jobID:string):Promise<serviceResult<Job>>{
    const job = await findJobByID(jobID);
    if(!job){
        return {success:false,errors:{message:["Job not Found"]}}
    }
    return {success:true,data:job};
}



export async function seedJobs():Promise<serviceResult<Job[]>>{
    const jobs = await seedJob();
    return {success:true,data:jobs};
}
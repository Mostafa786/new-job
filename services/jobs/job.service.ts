import { Job } from "@/type";
import { createJobInput, createJobScheme } from "./job.validation";
import z from "zod";

type serviceResult<T> = 
  {success:true; data?:T} 
| {success:false; errors?:Record<string,string[]>};

export async function CreateJob(input:createJobInput):Promise<serviceResult<Job>>{
    const validated = createJobScheme.safeParse(input);
    if (!validated.success){
        return {success:false,errors:z.flattenError(validated.error).fieldErrors}
    }
    console.log("Job here :",validated);
    return {success:true,data:validated.data as Job};
}
'use server'

import { CreateJob, DeleteJob, EditJob, GetJobs } from "@/services/jobs/job.service";
import { Job } from "@/type";
import { createJobInput} from "@/services/jobs/job.validation";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
// export async function testActions(input:string) {
    //     // console.log(formData);
    // console.log("createPost1");
    // }
export type CreateJobState = {
    errors?: Record<string , string[]>;
    values?: Record<string,unknown>
} | undefined;

export async function CreateJobActions(
    prevState:CreateJobState,
    formData:FormData
): Promise<CreateJobState> {
    // const input = formData.get("input");
    // const input2 = formData.get("input2");
    // console.log("testActions1",input,input2) 
    const raw = Object.fromEntries(formData) as unknown as Job;
//     const job = await CreateJob({
//     id:1,
//     title:raw.title as string,
//     companyName:raw.companyName as string,
//     location:raw.location as string,
//     minSalary:Number(raw.minSalary),
//     maxSalary:Number(raw.maxSalary),
//     workType:raw.workType as string,
//     score:Number(raw.score),
//     skills:raw.skills as unknown as string[],
//     remainTime: "2 hours",
//     jobType: "Remote",
//     salary: "327K$ - 400K$",
//     about:raw.about as string,
//     requirements: raw.requirements as unknown as string[],
//     benfits:raw.benfits as unknown as string[]
// });

const data : createJobInput = {
  ...raw,
  //   skills:raw.skills.toString().split(","),
  skills: JSON.parse(raw.skills as unknown as string),
  requirements: JSON.parse(raw.requirements as unknown as string),
  benfits: JSON.parse(raw.benfits as unknown as string),
};
    const result = await CreateJob(data);
    if (!result.success){
        return {
            "errors":result.errors,
            "values":result.values
        };
    }
    updateTag("jobs");
    redirect(`/dashboard/jobs`);
    // revalidatePath("/dashboard/jobs","layout")

}

export async function EditJobActions(
    id:string,
    prevState:CreateJobState,
    formData:FormData
): Promise<CreateJobState> {
    const raw = Object.fromEntries(formData) as unknown as Job;

const data : Job = {
  ...raw,
  //   skills:raw.skills.toString().split(","),
  skills: JSON.parse(raw.skills as unknown as string),
  requirements: JSON.parse(raw.requirements as unknown as string),
  benfits: JSON.parse(raw.benfits as unknown as string),
};
    const result = await EditJob(data,id);
    if (!result.success){
        return {
            "errors":result.errors,
            "values":result.values
        };
    }
    updateTag("jobs");
    redirect(`/dashboard/jobs`);
}

export async function DeleteJobAction(id: string) {
    const result = await DeleteJob(id);
    updateTag("jobs");
    return result
}

export async function GetNextJobsAction(cursor: string) {
    if (!cursor) {
        return {
            success: false as const,
            errors: { message: ["Invalid cursor"] }
        };
    }
    return await GetJobs(10, cursor);
}
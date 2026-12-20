'use server'

import { CreateJob } from "@/services/jobs/job.service";
import { Job } from "@/type";
import { createJobInput} from "@/services/jobs/job.validation";
// export async function testActions(input:string) {
    //     // console.log(formData);
    // console.log("createPost1");
    // }
export type CreateJobState = {
    errors?: Record<string , string[]>;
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
        return {"errors":result.errors};
    }
}
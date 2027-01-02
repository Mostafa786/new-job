import { CreateJob, seedJobs } from "@/services/jobs/job.service";
import { NextResponse } from "next/server";

// export async function POST(request:Request){
//     // const formData = await request.formData();
//     // const input = formData.get("input");
//     // const input2 = formData.get("input2");
//     const response = await request.json();
//     const input = response.input;
//     const input2 = response.input2;
//         const job = await CreateJob({
//         title:input as string,
//         companyName:"Future Tech",
//         location:"Egypt",
//         minSalary:Number(input2),
//         maxSalary:400000,
//         workType:"Remote",
//         skills:[],
//         about:"Job Description",
//         requirements: ["1 year of experience","real projects on it"],
//         benfits:["any benfites"]
//     });

//     return Response.json({message:"TEST SUCCESSFULLY"});
// }

// export async function GET(){
//     const result = await seedJobs();
//     return NextResponse.json(result);
// }
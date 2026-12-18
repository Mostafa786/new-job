import GlassCard from "@/components/ui/glass-card";
import Link from "next/link";
import CreateJobForm from "@/components/ui/create-job-form";
import Back from "@/compontents/Back";
//     {
//     id:1,
//     title:"Senior AI Engineer",
//     companyName:"NeruralTech Labs",
//     location:"San Francisco, CA",
//     minSalary:180000,
//     maxSalary:240000,
//     workType:"Full-Time",
//     score:10,
//     skills:["Python","PyTorch","LLMs","MLOps"],
//     remainTime: "2 hours ago",
//     jobType: "Full-time",
//     salary: "$180K - $240K",
//   about:
//     "Lead the development of cutting-edge machine learning models for natural language processing. You'll work with a team of world-class researchers to push the boundaries of AI.",
//   requirements: ["5+ years of relevant experience" , "Strong proficiency in Python and PyTorch", "Excellent communication and collaboration skills","Experience with agile development methodologies"],
//   benfits:["compative salary: $180-$240"]
//     },
export default function NewJob(){
return (<>
      <div className="p-5">
        <Back backName={"Back to Jobs"} returnTo={"/dashboard/jobs"}/>
    </div>
    <div className="flex justify-center items-center min-h-[calc(100dvh-10dvh)]">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">New Job</h1>
        <p className="body-text text-gray-500 mt-2">Enter Job details</p>
<CreateJobForm/>
      </GlassCard>
    </div>
    </>
  );
}
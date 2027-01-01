// export default async function JobDetailsPage({params}:jobDetailsType){
//     const {id} = await params;
//     return(
//         <div className="flex flex-col items-center justify-center h-screen">
//             <p className="text-4xl font-bold">Job Details : {id}</p>
//         </div>
//     );
// }

import Link from "next/link";
import { ArrowLeft, Briefcase, Clock, MapPin, Upload } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Job } from "@/type";
import { GetJob } from "@/services/jobs/job.service";
import { Suspense } from "react";

// type jobDetailsType = {
//     params:Promise<{jobID:string}>;
// }
export default function JobsDetailsPage({params}:{params:Promise<{id:string}>}){
    return(
        <Suspense fallback={<div>Loading job details...</div>}>
            <JobDetailPage params={params}/>
        </Suspense>
    );
}

async function JobDetailPage({params}:{params: Promise<{ id: string }>;}) {
  const {id} = await params;
  const result = await GetJob(id);
  if(!result.success){
      return(<div>Error Loading Jobs</div>);
  }
  const data = result.data!;
  const maxSalary = data.maxSalary>1000000?`$${Number((data.maxSalary/1000000).toFixed(2))}M`:
                    data.maxSalary>1000?`$${Number((data.maxSalary/1000).toFixed(2))}K`:
                    `$${Number(data.maxSalary.toFixed(2))}`;

  const minSalary = data.minSalary>1000000?`$${Number((data.minSalary/1000000).toFixed(2))}M`:
                    data.minSalary>1000?`$${Number((data.minSalary/1000).toFixed(2))}K`:
                    `$${Number(data.minSalary.toFixed(2))}`;
  const salary = `${minSalary}-${maxSalary}`
  return (
    <div className="max-sm:mx-5 mx-10 my-5">
      <Link href="/jobs" className="flex items-center gap-2 body-text text-gray-400 hover:text-white">
        <ArrowLeft className="size-4" />
        Back to Jobs
      </Link>

      <div className="grid sm:grid-cols-[3fr_1fr] gap-5 mt-6">
        <GlassCard className="p-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="page-title">{data.title}</h1>
              <p className="body-text text-gray-500 mt-1">{data.companyName}</p>
            </div>
            <div className="min-w-10 w-[5vw] aspect-square p-2 rounded-full border-2 border-emerald-400 flex items-center justify-center section-title font-bold text-emerald-400">
              7.0
            </div>
          </div>

          <div className="flex gap-6 flex-wrap body-text text-gray-500 mt-4">
            <p className="flex items-center gap-2"><MapPin className="size-4" />{data.location}</p>
            <p className="flex items-center gap-2"><Briefcase className="size-4" />{data.workType}</p>
            <p className="flex items-center gap-2"><Clock className="size-4" />2 hours ago</p>
          </div>

          <div className="flex gap-3 flex-wrap mt-5">
            {data.skills.map((skill, index) => (
              <GlassCard key={index} className="py-1 px-3 body-text">{skill}</GlassCard>
            ))}
          </div>

          <h2 className="section-title mt-8">About the Role</h2>
          <p className="body-text mt-3 whitespace-pre-wrap">{data.about}</p>

          <h2 className="section-title mt-8">Requirements</h2>
          <ul className="list-disc pl-6 body-text text-gray-400 mt-3">
            {data.requirements.map((req, index) => (
              <li key={index} className="my-2">{req}</li>
            ))}
          </ul>
          <h2 className="section-title mt-4">Benfits</h2>
          <ul className="list-disc pl-6 body-text text-gray-400 mt-3">
            {data.benfits.map((benf, index) => (
              <li key={index} className="my-2">{benf}</li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="p-6 h-fit">
          <h2 className="section-title max-sm:text-xl">Apply Now</h2>
          <p className="body-text text-gray-500 mt-1 max-sm:text-sm">{salary}</p>

          <form className="flex flex-col gap-4 mt-6">
            <label className="flex flex-col items-center gap-3 py-10 rounded-xl border border-dashed border-white/15 bg-white/5 cursor-pointer hover:bg-white/10">
              <Upload className="size-7 text-gray-400" />
              <p className="body-text text-gray-500 text-center">
                Drop your resume here or <span className="text-primary font-semibold">browse</span>
              </p>
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
            </label>
            <Input type={"text"} placeholder="Full Name" className="h-12" />
            <Input type="email" placeholder="Email" className="h-12" />
            <Button size="lg" className="w-full cursor-pointer py-5 px-8">Submit Application</Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
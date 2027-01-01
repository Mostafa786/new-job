import Link from "next/link";
import { Briefcase, Clock, MapPin} from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import Back from "@/compontents/Back";
import { GetJob } from "@/services/jobs/job.service";
import { Suspense } from "react";
import { Job } from "@/type";


export default function JobsDetails({params}:{params: Promise<{ jobID: string }>;}){
  return(
          <Suspense fallback={<div>Loading jobs...</div>}>
              <JobPage params={params}/>
          </Suspense>
      );
  }
  
async function JobPage({params}:{params: Promise<{ jobID: string }>;}){
    const {jobID} = await params;
    const result = await GetJob(jobID);
        if(!result.success){
          return(<div>Error Loading Jobs</div>);
        }
        const data = result.data!;
        // const jobListCards = result.data as Job[];
    // if (!job) return <p>Job not found</p>;
  return (
    <div className="max-sm:mx-5 mx-10 my-5">
    <div className="flex justify-between gap-3 flex-wrap">
      <Back backName={"Back to Jobs"} returnTo={"/dashboard/jobs"}/>
        <Link href={`/dashboard/jobs/${jobID}/edit`} className="rounded-lg"><Button size={"lg"} className={"bg-blue-500 hover:bg-blue-600 text-white p-4"}>Edit</Button></Link>
    </div>

      <div className="mt-6">
        <GlassCard className="max-sm:py-5 max-sm:px-3 sm:p-8">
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
      </div>
    </div>
  );
}
import Link from "next/link";
import {Search , MapPin , BriefcaseBusiness , Building , Trash , BriefcasePlus} from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import Radio from "@/components/ui/radio";
import { Button } from "@/components/ui/button";
import { jobsList } from "@/data/job";
import JobCards from "@/components/ui/jobCards";

export default function JobsList(){
    return(
        <div className="min-h-[calc(100dvh-10dvh)] xs:mx-15 max-xs:mx-5 my-10">
          {/* <div className="flex gap-3 sm:items-center mb-5 max-sm:flex-col-reverse">
            <GlassCard className={"flex-1 flex gap-3 p-3 flex-wrap"}>
                <Search></Search>
                <input className="flex-1 focus:outline-none focus:ring-0 body-text" type="text" placeholder="Search jobs, compaines, or skills ..."/>
            </GlassCard>
            <div className="max-sm:flex-1 flex justify-end">
              <Link href={`/dashboard/jobs/new`} className="rounded-lg"><Button className={"p-5 cursor-pointer"}><BriefcasePlus className="size-5"></BriefcasePlus> New Job</Button></Link>
          </div>
              </div>
            <div className="mb-10">
                <Radio titles={["All", "Full-time", "Part-time", "Remote", "Contract"]}></Radio>
            </div>
            <div className="flex flex-col gap-5">
                {
                 jobsList.map((jobDetails,index)=>{
        const mj = jobDetails.maxSalary
        const maxSalary = jobDetails.maxSalary>1000000?`$${Number((jobDetails.maxSalary/1000000).toFixed(2))}M`:
                          jobDetails.maxSalary>1000?`$${Number((jobDetails.maxSalary/1000).toFixed(2))}K`:
                          `$${Number(jobDetails.maxSalary.toFixed(2))}`;

        const minSalary = jobDetails.minSalary>1000000?`$${Number((jobDetails.minSalary/1000000).toFixed(2))}M`:
                          jobDetails.minSalary>1000?`$${Number((jobDetails.minSalary/1000).toFixed(2))}K`:
                          `$${Number(jobDetails.minSalary.toFixed(2))}`;
        const salary = `${minSalary}-${maxSalary}`
        return (
          <GlassCard key={index} className="p-4 flex hover:bg-white/10">
          <div className="flex-1 flex max-xs:flex-col">
            <div className="flex-1 flex flex-col justify-between">
          <Link href={`/dashboard/jobs/${index+1}`} className="rounded-2xl">
              <div className="flex xs:gap-3 items-center max-xs:justify-between">
                <h3 className="line-clamp-1 section-title">{jobDetails.title}</h3>
                <div className="text-primary body-text border border-primary rounded-full aspect-square p-2 flex justify-center items-center">{jobDetails.score.toFixed(1)}</div>
              </div>
              <div className="flex gap-2 items-center mt-1 mb-3">
              <Building size={20} className="text-gray-500"></Building>
              <p className="body-text text-gray-500">{jobDetails.companyName}</p>
              </div>
              <div className="flex gap-4 mb-3 flex-wrap">
                    <div className="flex gap-2 items-center">
                    <MapPin size={20} className="text-gray-500"></MapPin>
                    <p className="body-text text-gray-500">{jobDetails.location}</p>
                    </div>
                    <div className="flex gap-2 items-center">
                    <BriefcaseBusiness size={20} color="gray"></BriefcaseBusiness>
                    <p className="body-text text-gray-500">{jobDetails.workType}</p>
                    </div>
                    <p className="subsection-title text-primary">{salary}</p>
                </div>
              <div className="flex gap-3 flex-wrap mb-2">{jobDetails.skills.map((skill,index)=>{
                return(
                <GlassCard key={index} className="py-1 px-3 body-text">{skill}</GlassCard>
                );
              })}
              </div>
            </Link>
            </div>
              <div className="flex flex-col gap-2 justify-between xs:items-end">
                <p className="body-text text-gray-500">{jobDetails.remainTime}</p>
                <Button variant={"ghost"} className="text-red-500 h-10 aspect-square cursor-pointer hover:bg-red-600 hover:text-white rounded-full p-2 self-end"><Trash className="!w-6 !h-6"></Trash></Button>
                <div></div>
              </div>
            </div>
            </GlassCard>
        );
      })}
            </div> */}
            <JobCards isAdmin={true}/>
        </div>
    );
}
// import {Counter} from "@/compontents/layout";


import { Button } from "@/components/ui/button";
import GlassCard from "@/components/ui/glass-card";
import Link from "next/link";
import {ArrowRight} from "lucide-react";
import { GetFourJobs } from "@/services/jobs/job.service";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
    <div className="flex flex-col items-center md:justify-center md:min-h-[calc(100dvh-10dvh)] mt-5">
    <h3 className=""><GlassCard className="subsection-title text-primary py-1 px-5 rounded-full">AI-Powered Job Matching</GlassCard></h3>
    <h1 className="my-3 head-title flex flex-col items-center">
      <span>Find Your Next Role</span>
      <span className="text-primary">With AI Precision</span>
      </h1>
    <p className="body-text text-gray-500 mb-5 flex flex-col items-center xs:w-[36vw] text-center mx-5">
      Our intelligent matching engine analyzes your skills, experience, and
      preferences to connect you with opportunities tht truly fit.
      </p>
    <div className="flex gap-3 flex-wrap justify-center">
      <Button variant={"default"} className={"h-9 px-4 text-sm sm:h-11 sm:px-6 sm:text-base"}><Link href={"/jobs"}>Browse Jobs</Link></Button>
      <Button variant={"secondary"} className={"h-9 px-4 text-sm sm:h-11 sm:px-6 sm:text-base"}>Upload Resume</Button>
      </div>
  </div>
    <h2 className="page-title text-center pt-8">Featured Opportunities</h2>
    <Suspense fallback={<div>Loading jobs...</div>}>
      <HomeJobs />
    </Suspense>
    </>
  );
}
async function HomeJobs() {
    // can import server here if we work on a simple form 
  //   async function createPost(formData: FormData) {
  //   'use server'
  //   // ...
  // }

    const result = await GetFourJobs(4);
        if(!result.success){
          return(<div>Error Loading Jobs</div>);
        }
      const {data = []} = result;
        // const jobListCards = result.data as Job[];
  return (
    <>
    <div className="grid xs:grid-cols-2 gap-5 my-5 mx-10">
      {data.map((jobDetails,index)=>{
        const mj = jobDetails.maxSalary
        const maxSalary = jobDetails.maxSalary>1000000?`$${Number((jobDetails.maxSalary/1000000).toFixed(2))}M`:
                          jobDetails.maxSalary>1000?`$${Number((jobDetails.maxSalary/1000).toFixed(2))}K`:
                          `$${Number(jobDetails.maxSalary.toFixed(2))}`;

        const minSalary = jobDetails.minSalary>1000000?`$${Number((jobDetails.minSalary/1000000).toFixed(2))}M`:
                          jobDetails.minSalary>1000?`$${Number((jobDetails.minSalary/1000).toFixed(2))}K`:
                          `$${Number(jobDetails.minSalary.toFixed(2))}`;
        const salary = `${minSalary}-${maxSalary}`
        return (
          <Link key={index} href={`/jobs/${jobDetails.id}`} className="rounded-2xl">
          <GlassCard className="p-4 flex hover:bg-white/10">
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex md:justify-between max-md:flex-col">
                <h3 className="line-clamp-1 section-title">{jobDetails.title}</h3>
                <p className="text-primary line-clamp-1 subsection-title break-all">{salary}</p>
              </div>
              <p className="body-text text-gray-500 mt-1 mb-3">{`${jobDetails.companyName} · ${jobDetails.location}`}</p>
              <div className="flex gap-3 flex-wrap">{jobDetails.skills.map((skill,index)=>{
                return(
                <GlassCard key={index} className="py-1 px-3 body-text">{skill}</GlassCard>
                );
              })}
              </div>
              <div className="flex justify-between items-center mt-6">
                <p className="body-text text-gray-500">2 hours ago</p>
                <Button variant={"link"} size={"lg"} className={"cursor-pointer"}>View Details<ArrowRight></ArrowRight></Button>
              </div>
            </div>
            </GlassCard>
            </Link>
        );
      })}
    </div>
    <div className={"flex justify-center mb-10"}><Button variant={"outline"} size={"lg"} className={"py-6 px-10"}><Link href={"/jobs"}>View All Jobs</Link></Button></div>
  </>
  );
}

    {/* <h1 className="text-4xl font-bold">Job Board</h1>
    <p className="text-lg">Welcome to production app</p>
    <Link className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600" href={"/jobs"}>Browse Jobs</Link>

    <GlassCard className="p-6">
      <h2 className="text-xl font-bold text-foreground">
        Senior AI Engineer
      </h2>

      <p className="text-foreground/70 mt-2">
        Google · Remote
      </p>
    </GlassCard>
    <Button variant={"destructive"}><Link href={"/jobs"}>Browse Jobs</Link></Button>
    <Button variant={"default"}>Browse Jobs</Button>
    <Button variant={"ghost"}>Browse Jobs</Button>
    <Button variant={"link"}>Browse Jobs</Button>
    <Button variant={"outline"}>Browse Jobs</Button>
    <Button variant={"secondary"}>Browse Jobs</Button> */}

    {/* <Counter/> */}
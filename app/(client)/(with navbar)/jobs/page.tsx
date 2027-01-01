// import Link from "next/link";
// import {Search , MapPin , BriefcaseBusiness ,ArrowRight , Building} from "lucide-react";
// import GlassCard from "@/components/ui/glass-card";
// import Radio from "@/components/ui/radio";
// import { Button } from "@/components/ui/button";
// import { jobsList } from "@/data/job";
import JobProvider from "@/components/context/jobsProvider";
import JobCards from "@/components/ui/jobCards";
import { GetJobs, JobsPaginationResult } from "@/services/jobs/job.service";
import { Suspense } from "react";
// import { Job } from "@/type";
// import { Suspense } from "react";

export default async function JobsPage(){
    return (
        <Suspense>
          <JobsContent />
        </Suspense>
    );
  }
  
  async function JobsContent() {
    const result = await GetJobs();
    if(!result.success){
        return(<div>Error Loading Jobs</div>);
    }
    // const {data = []} = result;
    const { jobs, nextCursor, hasMore } = result.data as JobsPaginationResult;
    return(
        <div className="min-h-[calc(100dvh-20dvh)] xs:mx-15 max-xs:mx-5 my-10">
            <JobProvider jobs={jobs} nextCursor={nextCursor} hasMore={hasMore}>
            <JobCards isAdmin={false}/>
            </JobProvider>
        </div>
    );
}
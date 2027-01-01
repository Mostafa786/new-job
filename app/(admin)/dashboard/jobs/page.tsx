import JobProvider from "@/components/context/jobsProvider";
import JobCards from "@/components/ui/jobCards";
import { JobsPaginationResult } from "@/repositories/job.repository";
import { GetJobs } from "@/services/jobs/job.service";
import { Suspense } from "react";

// export default function JobsList(){
//     return(
//         <Suspense fallback={<div>Loading jobs...</div>}>
//             <JobPage/>
//         </Suspense>
//     );
// }

export default async function JobPage(){
  return (
      <Suspense>
        <JobsContent />
      </Suspense>
  );
}

async function JobsContent() {
  const result = await GetJobs(10);
  if(!result.success){
    return(<div>Error Loading Jobs</div>);
  }
  // const {data = []} = result;

  const { jobs, nextCursor, hasMore } = result.data as JobsPaginationResult;
  // const jobListCards = result.data as Job[];
    return(
        <div className="min-h-[calc(100dvh-10dvh)] xs:mx-15 max-xs:mx-5 my-10">
        <JobProvider jobs={jobs} nextCursor={nextCursor} hasMore={hasMore}>
        <JobCards isAdmin={true}/>
        </JobProvider>
        </div>
    );
}
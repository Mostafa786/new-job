import CreateJobForm from "@/components/ui/create-job-form";
import GlassCard from "@/components/ui/glass-card";
import Back from "@/compontents/Back";
import { GetJob } from "@/services/jobs/job.service";
import { Job } from "@/type";
import { Suspense } from "react";

type jobDetailsType = {
    params:Promise<{jobID:string}>;
}

export default async function JobDetailsEdit({params}:jobDetailsType){

    return(
            <Suspense fallback={<div>Loading jobs...</div>}>
                <JobPage params={params}/>
            </Suspense>
        );
    }
  async function JobPage({params}:jobDetailsType){
    const {jobID} = await params;
    const result = await GetJob(jobID);
        if(!result.success){
          return(<div>Error Loading Jobs</div>);
        }
        const data = result.data as Job;
    return(
<>
      <div className="p-5">
        <Back backName={"Back to Job Details"} returnTo={`/dashboard/jobs/${jobID}`}/>
    </div>
    <div className="flex justify-center items-center min-h-[calc(100dvh-10dvh)]">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Edit Job</h1>
        <p className="body-text text-gray-500 mt-2">Enter Job details</p>
<CreateJobForm formDetails={data}/>
      </GlassCard>
    </div>
    </>
    );
}
import CreateJobForm from "@/components/ui/create-job-form";
import GlassCard from "@/components/ui/glass-card";
import Back from "@/compontents/Back";
import { jobsList } from "@/data/job";

type jobDetailsType = {
    params:Promise<{jobID:string}>;
}

export default async function JobDetailsEdit({params}:jobDetailsType){
    const {jobID} = await params;
    const details = jobsList.find((j)=>j.id === Number(jobID));
    return(
<>
      <div className="p-5">
        <Back backName={"Back to Job Details"} returnTo={`/dashboard/jobs/${jobID}`}/>
    </div>
    <div className="flex justify-center items-center min-h-[calc(100dvh-10dvh)]">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Edit Job</h1>
        <p className="body-text text-gray-500 mt-2">Enter Job details</p>
<CreateJobForm formDetails={details}/>
      </GlassCard>
    </div>
    </>
    );
}
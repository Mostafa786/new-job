
import { applicationsList } from "@/data/application";
import { jobsList } from "@/data/job";
import { FileText, Mail, User, Briefcase } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import Back from "@/compontents/Back";
import ReviewActions from "@/components/ui/review_actions";
import { GetApplicationWithJobDetails } from "@/services/application/application.service";
import { ApplicationWithJob } from "@/type/applicationWithJobs";
import { Suspense } from "react";

type reviewApplicationType = {
  params: Promise<{ applicationID: string }>;
};

export default function ReviewApplication({ params }: reviewApplicationType) {
  return(
    <Suspense>
        <ApplicationPage params={params}/>
    </Suspense>
);
}

async function ApplicationPage({params}:{params: Promise<{ applicationID: string }>;}){
  const { applicationID } = await params;
    const result = await GetApplicationWithJobDetails(applicationID);
  if(!result.success){
    return(<p>Application not found</p>);
  }

  const application = result.data as ApplicationWithJob
  // const application = applicationsList.find((a) => a.id === Number(applicationID));
  // if (!application) return <p>Application not found</p>;

  // const job = jobsList.find((j) => j.id === application.jobId);

  return (
    <div className="max-sm:mx-5 mx-10 my-5">
      <Back
        backName={"Back to Job"}
        returnTo={`/dashboard/applications/${applicationID}`}
      />

      <div className="mt-6">
        <GlassCard className="max-sm:py-5 max-sm:px-3 sm:p-8">
          <h1 className="page-title">Review Application</h1>
            <p className="body-text text-gray-500 mt-1 flex items-center gap-2">
              <Briefcase className="size-4" />
              {application.title} · {application.companyName}
            </p>

          <div className="mt-6 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <User className="size-5 text-gray-500" />
              <p className="body-text">{application.applicantName}</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="size-5 text-gray-500" />
              <p className="body-text">{application.applicantEmail}</p>
            </div>
          </div>

          <h2 className="section-title mt-8">CV</h2>
          <GlassCard className="mt-3 p-3 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <FileText className="size-5 text-gray-500" />
              <p className="body-text text-gray-500">
                {application.applicantName.replace(" ", "_")}_CV.pdf
              </p>
            </div>
            <a href={application.cvUrl} target="_blank" rel="noopener noreferrer">
              <span className="body-text text-primary hover:underline cursor-pointer">
                View CV
              </span>
            </a>
          </GlassCard>

          <h2 className="section-title mt-8">Decision</h2>
          <ReviewActions applicationId={application.id} currentStatus={application.status} />
        </GlassCard>
      </div>
    </div>
  );
}
import Link from "next/link";
import { jobsList } from "@/data/job";
import { applicationsList, ApplicationStatus } from "@/data/application";
import { Briefcase, Clock, MapPin, Mail, User } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import Back from "@/compontents/Back";

type applicationDetailsType = {
  params: Promise<{ applicationID: string }>;
};

const statusStyles: Record<ApplicationStatus, string> = {
  underReview: "text-amber-500 border-amber-500",
  accepted: "text-emerald-400 border-emerald-400",
  rejected: "text-red-500 border-red-500",
};

const statusLabels: Record<ApplicationStatus, string> = {
  underReview: "Under Review",
  accepted: "Accepted",
  rejected: "Rejected",
};

export default async function ApplicationJobDetails({ params }: applicationDetailsType) {
  const { applicationID } = await params;
  const application = applicationsList.find((a) => a.id === Number(applicationID));

  if (!application) return <p>Application not found</p>;

  const job = jobsList.find((j) => j.id === application.jobId);
  if (!job) return <p>Job not found</p>;

  return (
    <div className="max-sm:mx-5 mx-10 my-5">
      <div className="flex justify-between gap-3 flex-wrap">
        <Back backName={"Back to Applications"} returnTo={"/dashboard/applications"} />
        <Link href={`/dashboard/applications/${applicationID}/review`} className="rounded-lg">
          <Button size={"lg"} className={"bg-blue-500 hover:bg-blue-600 text-white p-4"}>
            Review Application
          </Button>
        </Link>
      </div>

      <div className="mt-6">
        <GlassCard className="max-sm:py-5 max-sm:px-3 sm:p-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="page-title">{job.title}</h1>
              <p className="body-text text-gray-500 mt-1">{job.companyName}</p>
            </div>
            <div className="min-w-10 w-[5vw] aspect-square p-2 rounded-full border-2 border-emerald-400 flex items-center justify-center section-title font-bold text-emerald-400">
              {job.score}
            </div>
          </div>

          <div className="flex gap-6 flex-wrap body-text text-gray-500 mt-4">
            <p className="flex items-center gap-2"><MapPin className="size-4" />{job.location}</p>
            <p className="flex items-center gap-2"><Briefcase className="size-4" />{job.jobType}</p>
            <p className="flex items-center gap-2"><Clock className="size-4" />{job.remainTime}</p>
          </div>

          <div className="flex gap-3 flex-wrap mt-5">
            {job.skills.map((skill, index) => (
              <GlassCard key={index} className="py-1 px-3 body-text">{skill}</GlassCard>
            ))}
          </div>

          <h2 className="section-title mt-8">About the Role</h2>
          <p className="body-text mt-3">{job.about}</p>

          <h2 className="section-title mt-8">Requirements</h2>
          <ul className="list-disc pl-6 body-text text-gray-400 mt-3">
            {job.requirements.map((req, index) => (
              <li key={index} className="my-2">{req}</li>
            ))}
          </ul>
          <h2 className="section-title mt-4">Benfits</h2>
          <ul className="list-disc pl-6 body-text text-gray-400 mt-3">
            {job.benfits.map((benf, index) => (
              <li key={index} className="my-2">{benf}</li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <div className="mt-6">
        <GlassCard className="max-sm:py-5 max-sm:px-3 sm:p-8">
          <div className="flex justify-between items-start flex-wrap gap-3">
            <h2 className="section-title">Applicant</h2>
            <div className={`body-text border rounded-full px-3 py-1 ${statusStyles[application.status]}`}>
              {statusLabels[application.status]}
            </div>
          </div>
          <div className="flex gap-2 items-center mt-4">
            <User className="size-4 text-gray-500" />
            <p className="body-text text-gray-500">{application.applicantName}</p>
          </div>
          <div className="flex gap-2 items-center mt-2">
            <Mail className="size-4 text-gray-500" />
            <p className="body-text text-gray-500">{application.applicantEmail}</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
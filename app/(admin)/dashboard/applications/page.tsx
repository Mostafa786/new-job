import Link from "next/link";
import { Search, Mail, BriefcaseBusiness, Building, Eye } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";
import Radio from "@/components/ui/radio";
// import { applicationsList } from "@/data/application";
import { jobsList } from "@/data/job";
import { GetApplications } from "@/services/application/application.service";
import { ApplicationStatus } from "@/type";
// import { jobsList } from "@/data/job";

const statusStyles: Record<ApplicationStatus, string> = {
  underReview: "text-amber-500 border-amber-500",
  accepted: "text-green-500 border-green-500",
  rejected: "text-red-500 border-red-500",
};

const statusLabels: Record<ApplicationStatus, string> = {
  underReview: "Under Review",
  accepted: "Accepted",
  rejected: "Rejected",
};

export default async function Applications() {
  const result = await GetApplications();
  if(!result.success){
    return(<div>Error</div>)
  }

  const application = result.data

    return (
        <div className="min-h-[calc(100dvh-10dvh)] xs:mx-15 max-xs:mx-5 my-10">
      <div className="flex gap-3 sm:items-center mb-5 max-sm:flex-col-reverse">
        <GlassCard className={"flex-1 flex gap-3 p-3 flex-wrap"}>
          <Search></Search>
          <input
            className="flex-1 focus:outline-none focus:ring-0 body-text"
            type="text"
            placeholder="Search by applicant name, email, or job ..."
          />
        </GlassCard>
      </div>
      <div className="mb-10">
        {/* <Radio titles={["All", "Under Review", "Accepted", "Rejected"]}></Radio> */}
      </div>
      <div className="flex flex-col gap-5">
        {application!.map((application, index) => {
        const job = jobsList.find((j)=>j.id === application.jobId);
          return (
            <GlassCard key={index} className="p-4 flex hover:bg-white/10">
              <div className="flex-1 flex max-xs:flex-col">
                <div className="flex-1 flex flex-col justify-between">
                  <Link href={`/dashboard/applications/${index + 1}`} className="rounded-2xl">
                    <div className="flex xs:gap-3 items-center max-xs:justify-between">
                      <h3 className="line-clamp-1 section-title">{application.applicantName}</h3>
                      <div
                        className={`body-text border rounded-full px-3 py-1 ${statusStyles[application.status]}`}
                      >
                        {statusLabels[application.status]}
                      </div>
                    </div>
                    <div className="flex gap-2 items-center mt-1 mb-3">
                      <Mail size={20} className="text-gray-500"></Mail>
                      <p className="body-text text-gray-500">{application.applicantEmail}</p>
                    </div>
                    <div className="flex gap-4 mb-3 flex-wrap">
                      <div className="flex gap-2 items-center">
                        <BriefcaseBusiness size={20} color="gray"></BriefcaseBusiness>
                        <p className="body-text text-gray-500">{job?.title}</p>
                      </div>
                      <div className="flex gap-2 items-center">
                        <Building size={20} className="text-gray-500"></Building>
                        <p className="body-text text-gray-500">{job?.companyName}</p>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="flex flex-col gap-2 justify-between xs:items-end">
                  <p className="body-text text-gray-500">{application.appliedAgo}</p>
                  <Link href={`/dashboard/applications/${index + 1}/review`}>
                    <div className="text-primary h-10 aspect-square cursor-pointer hover:bg-primary/10 rounded-full p-2 flex items-center justify-center">
                      <Eye className="!w-6 !h-6"></Eye>
                    </div>
                  </Link>
                  <div></div>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
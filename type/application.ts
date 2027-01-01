export const applicationsStatusType = ["underReview","accepted","rejected"]

export type ApplicationStatus = "underReview" | "accepted" | "rejected";

export interface Application {
  id:string,
  candidateId: string;
  jobId: string; // matches job.id in data/job.ts
  applicantName: string;
  applicantEmail: string;
  cvUrl: string;
  appliedAgo: string;
  status: ApplicationStatus;
}
// export type ApplicationStatus = "underReview" | "accepted" | "rejected";

import { Application } from "@/type";

// export interface Application {
//   id: number;
//   jobId: number; // matches job.id in data/job.ts
//   applicantName: string;
//   applicantEmail: string;
//   cvUrl: string;
//   appliedAgo: string;
//   status: ApplicationStatus;
// }

export const applicationsList: Application[] = [
  {
    id: "1",
    jobId: "2",
    applicantName: "Ahmed Khaled",
    applicantEmail: "ahmed.khaled@example.com",
    cvUrl: "/cvs/ahmed-khaled.pdf",
    appliedAgo: "2 hours ago",
    status: "underReview",
    candidateId: "58389793543"
  },
  {
    id: "2",
    jobId: "2",
    applicantName: "Mona Youssef",
    applicantEmail: "mona.youssef@example.com",
    cvUrl: "/cvs/mona-youssef.pdf",
    appliedAgo: "1 day ago",
    status: "accepted",
    candidateId: "58389793543"
  },
  {
    id: "3",
    jobId: "3",
    applicantName: "Omar Farouk",
    applicantEmail: "omar.farouk@example.com",
    cvUrl: "/cvs/omar-farouk.pdf",
    appliedAgo: "3 days ago",
    status: "rejected",
    candidateId: "58389793543"
  },
  {
    id: "4",
    jobId: "4",
    applicantName: "Sara Adel",
    applicantEmail: "sara.adel@example.com",
    cvUrl: "/cvs/sara-adel.pdf",
    appliedAgo: "5 days ago",
    status: "underReview",
    candidateId: "58389793543"
  },
];
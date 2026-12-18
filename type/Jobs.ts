// import { Interface } from "readline";

export interface Job {
    id:number;
    title:string;
    companyName:string;
    location:string;
    minSalary:number;
    maxSalary:number,
    workType:string,
    score:number,
    skills:string[];
    remainTime: string;
    jobType: string
    salary: string;
  about:string;
  requirements: string[];
  benfits:string[];
}
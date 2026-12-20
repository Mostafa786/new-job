export interface Job {
    id:number;
    title:string;
    companyName:string;
    location:string;
    minSalary:number;
    maxSalary:number,
    workType:string,
    score:number,
    remainTime: string;
    jobType: string
    salary: string;
    about:string;
    skills:string[];
    requirements: string[];
    benfits:string[];
}
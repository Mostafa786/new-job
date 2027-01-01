export interface Job {
    id:string;
    title:string;
    companyName:string;
    location:string;
    minSalary:number;
    maxSalary:number,
    workType:string,
    about:string;
    skills:string[];
    requirements: string[];
    benfits:string[];
}
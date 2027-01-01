import { applicationsList } from "@/data/application";
import { jobsList } from "@/data/job";
import { Job , Application } from "@/type";

// type ApplicationWithJob = Application & {
//   job: Job | undefined;
// };
type ApplicationWithJob = Application & Partial<Job>

type serviceResult<T> = 
  {success:true; data?:T} 
| {success:false; errors?:Record<string,string[]>;};

export async function GetApplications():Promise<serviceResult<ApplicationWithJob[]>>{
  // const data = [{"id":1}]
    const data = applicationsList;
  // const updatedData = data.map((application) => ({
  //   ...application,
  //   ...jobsList.find((j) => j.id === application.jobId),
  // }));
  if(!data){
    return {success:false,errors:{message:["Applications not Found"]}}
  }
  const updatedData = data.map((application) => {
  const job = jobsList.find((j) => j.id === application.jobId);
  // if(!job){
  //     return {success:false,errors:{message:["Jobs not Found"]}}
  //   }
  return {
    ...application,
    title: job?.title,
    location: job?.location,
  };
});
if(!updatedData){
  return({success:false,errors:{message:["fd"]}});
}
    return({success:true,data:updatedData});
}

export async function GetApplicationWithJobDetails(applicationID:string):Promise<serviceResult<ApplicationWithJob>>{
  // const data = [{"id":1}]
    const data = applicationsList.find((i)=>i.id === applicationID) as Application;
  // const updatedData = data.map((application) => ({
  //   ...application,
  //   ...jobsList.find((j) => j.id === application.jobId),
  // }));
  if(!data){
    return {success:false,errors:{message:["Application not Found"]}}
  }
  const job = jobsList.find((j) => j.id === data.jobId) as Job;
  // return {
  //   ...job
  // };
  const updatedData = {
    ...data,
    ...job
  }
  console.log({data,job});
  console.log(updatedData);
if(!updatedData){
    return {success:false,errors:{message:["Job not Found"]}}
  }
  
    return({success:true,data:updatedData});
}

export async function GetApplication(applicationID:string){
  const applicationDetails = applicationsList.find((j)=>{j.id === applicationID})
  if(!applicationDetails){
    return {success:false,errors:{message:["Job not Found"]}}
  }
  return {success:true,data:applicationDetails}
}
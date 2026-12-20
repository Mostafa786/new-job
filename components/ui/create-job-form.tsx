"use client"

import { Dispatch, SetStateAction, useActionState, useState } from "react";
import { Button } from "./button";
import { Input } from "./input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./select";
import { CreateJobActions, CreateJobState } from "@/app/actions/jobs/job.action";
import { TextArea } from "./textArea";
const items = [
  { label: "Full-time", value: "fullTime" },
  { label: "Part-time", value: "partTime" },
  { label: "Contract", value: "contract" },
  { label: "Remote", value: "remote" },
];

type JobFormDetails = {
  id:Number;
  title: string;
  companyName: string;
  location: string;
  minSalary: Number;
  maxSalary: Number;
  skills: string[];
  jobType: string;
  about: string;
  requirements: string[];
  benfits: string[];
};

export default function CreateJobForm({
  formDetails = {
  id:0,
  title:"",
  companyName:"",
  location:"",
  minSalary:0,
  maxSalary:0,
  skills:[],
  jobType:"",
  about:"",
  requirements:[],
  benfits:[]
  }
}:{formDetails?: JobFormDetails}){
let About = "";
const [state,formAction,isPending] = useActionState<CreateJobState , FormData>(CreateJobActions,undefined);
const [minimumSalary, setMinimumSalary] = useState((formDetails.minSalary).toString());
const [maximumSalary, setMaximumSalary] = useState(formDetails.maxSalary.toString());

const [jobType , setJobType] = useState<String | null>(formDetails.jobType);

const [about,setAbout] = useState(formDetails.about);

const [skills, setSkills] = useState<string[]>(formDetails.skills);
const [skillInput, setSkillInput] = useState("");

const [benfits, setBenfits] = useState<string[]>(formDetails.benfits);
const [benfitInput, setBenfitInput] = useState("");

const [requirements, setRequirements] = useState<string[]>(formDetails.requirements);
const [requirementInput, setRequirementInput] = useState("");
  
  return(
    <form action={formAction} className="flex flex-col gap-5 mt-8">

      <InputFeatures state={state?.errors?.title?.[0]} name={"title"} labelName="Job Title" placeholderName="Senior Product Engineer"/>
      <InputFeatures state={state?.errors?.companyName?.[0]} name={"companyName"} labelName="Company Name" placeholderName="NeruralTech Labs"/>
      <InputFeatures state={state?.errors?.location?.[0]} name={"location"} labelName="Location" placeholderName="San Francisco, CA"/>


      <div className="flex gap-3">
        <SalaryInput error={state?.errors?.minSalary?.[0]} salary={minimumSalary} name={"minSalary"} setSalary={setMinimumSalary} placeHolderName="10,000"/>
        <SalaryInput error={state?.errors?.maxSalary?.[0]} salary={maximumSalary} name={"maxSalary"} setSalary={setMaximumSalary} placeHolderName="50,000"/>
      </div>


      <div className="flex flex-col gap-2">
        <label htmlFor="Job Type" className="body-text text-gray-400">Job Type</label>
        <Select items={items} name="workType"
          value={jobType} 
          onValueChange={setJobType}
          >
          <SelectTrigger className={`w-full py-6 ${state?.errors?.workType?.[0] && "border-red-500"}`}>
            <SelectValue placeholder="Select Job Type" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              <SelectLabel>Job Type</SelectLabel>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                      {item.label}
                </SelectItem>))}
            </SelectGroup>
          </SelectContent>
      </Select>
      {state?.errors?.workType?.[0] && <p className="text-red-500 text-sm">{state?.errors?.workType?.[0]}</p>}
      </div>

{/* 
      <div className="flex flex-col gap-2">
        <label htmlFor="JobDetails" className="body-text text-gray-400">Job Details</label>
        <textarea name="about"
        onChange={(e)=>{setAbout(e.target.value)}}
        value={about}
          id="JobDetails"
          placeholder="Write Job Details..."
          className=" min-h-30 resize-none rounded-lg p-2 bg-white/5 border-white/10 outline-none focus-visible:border-primary focus-visible:ring-1 placeholder:text-sm focus-visible:ring-primary"
        />
      </div> */}
      <TextArea label="Job Details" name="about" value={About} onChange={(e)=>{About = e.target.value}} placeholder="Write Job Details..." error={state?.errors?.about?.[0]}/>

      <MultiFeatures title="Skills" name={"skills"} errorMessage={state?.errors?.skills?.[0]} listOfValues={skills} value={skillInput} setListOfValues={setSkills} setValue={setSkillInput} />
      <MultiFeatures title="Requirements" name={"requirements"} errorMessage={state?.errors?.requirements?.[0]} listOfValues={requirements} value={requirementInput} setListOfValues={setRequirements} setValue={setRequirementInput} />
      <MultiFeatures title="Benfits" name={"benfits"} errorMessage={state?.errors?.benfits?.[0]} listOfValues={benfits} value={benfitInput} setListOfValues={setBenfits} setValue={setBenfitInput} />

      <Button type={"submit"} size="lg" className="w-full h-12 cursor-pointer">Save</Button>
    </form>
  );
}

const InputFeatures = ({labelName , name , placeholderName , state}:{labelName:string, name:string, placeholderName:string, state:string | undefined})=>{
  return(
        <div className="flex flex-col gap-2">
        <label htmlFor={labelName.replaceAll(""," ")} className="body-text text-gray-400">{labelName}</label>
        <Input id={labelName.replaceAll(""," ")} error={state} name={name} type="text" placeholder={placeholderName} className="h-12 bg-white/5 border-white/10" />
        </div>
  );
}
const SalaryInput = ({salary,setSalary,placeHolderName,name,error}:{error:string|undefined,salary:string,setSalary:Dispatch<SetStateAction<string>>,placeHolderName:string,name:string})=>{
      const handleChange = (value: string) => {
      // Allow digits only
      const digits = value.replace(/[^0-9]/g, "");
  
      setSalary(digits);
    };
  
    // Format display only
    const formattedSalary = salary;
      // ? Number(salary).toLocateString("en-US")
      // : "";
  return(
      <div className="flex flex-col gap-2">
      <label htmlFor="MinimumSalary" className="body-text text-gray-400">Minmum Salary</label>
      <Input id="MinimumSalary" name={name}
      type="text"
      inputMode="numeric"
      placeholder={placeHolderName}
      value={formattedSalary}
      onChange={(e) => handleChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
        }
      }}
      className="h-12 bg-white/5 border-white/10 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [appearance:textfield]" />
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>
  );
}
const MultiFeatures = ({title,name,errorMessage,listOfValues,setListOfValues,value,setValue}:{title:string,name:string,errorMessage:string | undefined,listOfValues:string[],value:string,setListOfValues:Dispatch<SetStateAction<string[]>>,setValue:Dispatch<SetStateAction<string>>})=>{
const addSkill = () => {
  const skill = value.trim();

  if (!skill) return;
  if (listOfValues.includes(skill)) return;

  setListOfValues([...listOfValues, skill]);
  setValue("");
};

const removeSkill = (skill: string) => {
  setListOfValues(listOfValues.filter((item) => item !== skill));
};
  return(
    <div>
  <input
  type="hidden"
  name={name}
  value={JSON.stringify(listOfValues)}
/>
  <div className="flex flex-col gap-2">
    <label htmlFor={title} className="body-text text-gray-400">{title}</label>
<div className="flex gap-2 items-center">
  <Input
    placeholder={`Enter job ${title.toLowerCase()} ...`}
    value={value}
    className="h-12 bg-white/5 border-white/10"
    onChange={(e) => setValue(e.target.value)}
    error={errorMessage}
  />

  <Button variant={"link"} onClick={addSkill}>
    Add
  </Button>
</div>

{listOfValues.length>0 && <div className="flex flex-wrap gap-2 mt-3">
  {listOfValues.map((skill) => (
    <div
    key={skill}
    className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1 break-all"
    >
      <span>{skill}</span>
      <button
        type="button"
        onClick={() => removeSkill(skill)}
        className="text-red-500 cursor-pointer"
        >
        ×
      </button>
    </div>
  ))}
</div>}
  </div>
</div>
 );
}
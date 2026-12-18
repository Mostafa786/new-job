"use client"

import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "./button";
import { Input } from "./input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./select";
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

const [jobTitle,setJobTitle] = useState(formDetails.title);
const [companyName,setCompanyName] = useState(formDetails.companyName);
const [location,setLocation] = useState(formDetails.location);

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
    <form className="flex flex-col gap-5 mt-8">

      <InputFeatures inputValue={jobTitle} setInput={setJobTitle} labelName="Job Title" placeholderName="Senior Product Engineer"/>
      <InputFeatures inputValue={companyName} setInput={setCompanyName} labelName="Company Name" placeholderName="NeruralTech Labs"/>
      <InputFeatures inputValue={location} setInput={setLocation} labelName="Location" placeholderName="San Francisco, CA"/>


      <div className="flex gap-3">
        <SalaryInput salary={minimumSalary} setSalary={setMinimumSalary} placeHolderName="10,000"/>
        <SalaryInput salary={maximumSalary} setSalary={setMaximumSalary} placeHolderName="50,000"/>
      </div>


      <div className="flex flex-col gap-2">
        <label htmlFor="Job Type" className="body-text text-gray-400">Job Type</label>
        <Select items={items} 
          value={jobType} 
          onValueChange={setJobType}
          // defaultValue={""}
          >
          <SelectTrigger className={"w-full py-6"}>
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
      </div>


      <div className="flex flex-col gap-2">
        <label htmlFor="JobDetails" className="body-text text-gray-400">Job Details</label>
        <textarea
        onChange={(e)=>{setAbout(e.target.value)}}
        value={about}
          id="JobDetails"
          placeholder="Write Job Details..."
          className=" min-h-30 resize-none rounded-lg p-2 bg-white/5 border-white/10 outline-none focus-visible:border-primary focus-visible:ring-1 placeholder:text-sm focus-visible:ring-primary"
        />
      </div>

      <MultiFeatures title="Skills" listOfValues={skills} value={skillInput} setListOfValues={setSkills} setValue={setSkillInput} />
      <MultiFeatures title="Requirements" listOfValues={requirements} value={requirementInput} setListOfValues={setRequirements} setValue={setRequirementInput} />
      <MultiFeatures title="Benfits" listOfValues={benfits} value={benfitInput} setListOfValues={setBenfits} setValue={setBenfitInput} />

      <Button size="lg" className="w-full h-12 cursor-pointer">Save</Button>
    </form>
  );
}
const InputFeatures = ({labelName , placeholderName , inputValue ,setInput}:{labelName:string, placeholderName:string, inputValue:string, setInput:Dispatch<SetStateAction<string>>})=>{
  return(
        <div className="flex flex-col gap-2">
        <label htmlFor={labelName.replaceAll(""," ")} className="body-text text-gray-400">{labelName}</label>
        <Input id={labelName.replaceAll(""," ")} type="text" onChange={(e)=>{setInput(e.target.value);}} value={inputValue} placeholder={placeholderName} className="h-12 bg-white/5 border-white/10" />
        </div>
  );
}
const SalaryInput = ({salary,setSalary,placeHolderName}:{salary:string,setSalary:Dispatch<SetStateAction<string>>,placeHolderName:string})=>{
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
      <Input id="MinimumSalary"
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
      </div>
  );
}
const MultiFeatures = ({title,listOfValues,setListOfValues,value,setValue}:{title:string,listOfValues:string[],value:string,setListOfValues:Dispatch<SetStateAction<string[]>>,setValue:Dispatch<SetStateAction<string>>})=>{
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
  <div className="flex flex-col gap-2">
    <label htmlFor={title} className="body-text text-gray-400">{title}</label>
<div className="flex gap-2 items-center">
  <Input
    placeholder={`Enter job ${title.toLowerCase()} ...`}
    value={value}
    className="h-12 bg-white/5 border-white/10"
    onChange={(e) => setValue(e.target.value)}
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
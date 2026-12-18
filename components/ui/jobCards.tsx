"use client";

import { jobsList } from "@/data/job";
import Link from "next/link";
import GlassCard from "./glass-card";
import { ArrowRight, BriefcaseBusiness, Building, MapPin, Trash } from "lucide-react";
import { Button } from "./button";
import SearchComponent from "./search";
import Radio from "./radio";
import { useState } from "react";

export default function JobCards({isAdmin}:{isAdmin:boolean}){
    const [search,setSearch] = useState("");
    const [chooseIndex,setChooseIndex] = useState(0);
    const titles=[
        "All",
        "Full-time",
        "Part-time",
        "Remote",
        "Contract"];
    const jobListCards = 
                        chooseIndex === 0 && search === ""?jobsList:
                        chooseIndex === 0 && search !== ""?jobsList.filter((i)=>i.title.toLowerCase().includes(search.toLowerCase())):
                        chooseIndex !== 0 && search === ""?jobsList.filter((i)=> i.workType === titles[chooseIndex]):
                        jobsList.filter((i)=> i.workType === titles[chooseIndex] && i.title.toLowerCase().includes(search.toLowerCase()));
    return(
    <div>
    <SearchComponent items={search} setItems={setSearch} isAdmin={isAdmin}/>
    <Radio titles={titles} index={chooseIndex} setIndex={setChooseIndex}/>
    <div className="flex flex-col gap-5">
        {
        jobListCards.map((jobDetails,index)=>{
        const mj = jobDetails.maxSalary
        const maxSalary = jobDetails.maxSalary>1000000?`$${Number((jobDetails.maxSalary/1000000).toFixed(2))}M`:
                          jobDetails.maxSalary>1000?`$${Number((jobDetails.maxSalary/1000).toFixed(2))}K`:
                          `$${Number(jobDetails.maxSalary.toFixed(2))}`;

        const minSalary = jobDetails.minSalary>1000000?`$${Number((jobDetails.minSalary/1000000).toFixed(2))}M`:
                          jobDetails.minSalary>1000?`$${Number((jobDetails.minSalary/1000).toFixed(2))}K`:
                          `$${Number(jobDetails.minSalary.toFixed(2))}`;
        const salary = `${minSalary}-${maxSalary}`
        return (
          <GlassCard key={index} className="hover:bg-white/10 flex p-4">
          <Link key={index} href={"/jobs/1"} className="rounded-2xl  flex-1 flex">
          <div className="flex-1 flex max-xs:flex-col">
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex xs:gap-3 items-center max-xs:justify-between">
                <h3 className="line-clamp-1 section-title">{jobDetails.title}</h3>
                <div className="text-primary body-text border border-primary rounded-full aspect-square p-2 flex justify-center items-center">{jobDetails.score.toFixed(1)}</div>
              </div>
              <div className="flex gap-2 items-center mt-1 mb-3">
              <Building size={20} className="text-gray-500"></Building>
              <p className="body-text text-gray-500">{jobDetails.companyName}</p>
              </div>
              <div className="flex gap-4 mb-3 flex-wrap">
                    <div className="flex gap-2 items-center">
                    <MapPin size={20} className="text-gray-500"></MapPin>
                    <p className="body-text text-gray-500">{jobDetails.location}</p>
                    </div>
                    <div className="flex gap-2 items-center">
                    <BriefcaseBusiness size={20} color="gray"></BriefcaseBusiness>
                    <p className="body-text text-gray-500">{jobDetails.workType}</p>
                    </div>
                    <p className="subsection-title text-primary">{salary}</p>
                </div>
              <div className="flex gap-3 flex-wrap mb-2">{jobDetails.skills.map((skill,index)=>{
                return(
                <GlassCard key={index} className="py-1 px-3 body-text">{skill}</GlassCard>
                );
              })}
              </div>
            </div>
              {!isAdmin&&<div className="flex flex-col gap-2 justify-between xs:items-end">
                <p className="body-text text-gray-500">{jobDetails.remainTime}</p>
                <Button size={"lg"} className={"cursor-pointer"}>Apply<ArrowRight></ArrowRight></Button>
              </div>}
            </div>
            </Link>
              {isAdmin&&<div className="flex flex-col gap-2 justify-between xs:items-end">
                <p className="body-text text-gray-500">{jobDetails.remainTime}</p>
                <Button variant={"ghost"} className="text-red-500 h-10 aspect-square cursor-pointer hover:bg-red-600 hover:text-white rounded-full p-2 self-end"><Trash className="!w-6 !h-6"></Trash></Button>
                <div></div>
              </div>}
            </GlassCard>
        );
      })}
            </div>
            </div>
    );
}
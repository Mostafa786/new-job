'use client'

import { Dispatch, SetStateAction } from "react";
import GlassCard from "./glass-card";
import { Button } from "./button";

export default function Radio({titles,index,setIndex}:{titles:string[], index:number, setIndex:Dispatch<SetStateAction<number>>}){
    return(
        <div className="flex flex-wrap gap-3 mb-5">
            {titles.map((title,i)=>{
                return <GlassCard key={i} className={`${index == i?"bg-primary text-black hover:bg-primary/80":"hover:bg-white/10"}`}>
                    <Button variant={"ghost"} onClick={()=>{setIndex(i)}} className={"rounded-full"}>{title}</Button></GlassCard>
            })}
        </div>
    );
}
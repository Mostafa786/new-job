// import Link from "next/link";
// import {Search , MapPin , BriefcaseBusiness ,ArrowRight , Building} from "lucide-react";
// import GlassCard from "@/components/ui/glass-card";
// import Radio from "@/components/ui/radio";
// import { Button } from "@/components/ui/button";
// import { jobsList } from "@/data/job";
import JobCards from "@/components/ui/jobCards";

export default function JobsPage(){
    return(
        <div className="min-h-[calc(100dvh-20dvh)] xs:mx-15 max-xs:mx-5 my-10">
<JobCards isAdmin={false}/>
        </div>
    );
}
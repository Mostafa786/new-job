import { BriefcasePlus, Search } from "lucide-react";
import GlassCard from "./glass-card";
import { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import { Button } from "./button";

export default function SearchComponent({items,setItems,isAdmin}:{items:string, setItems:Dispatch<SetStateAction<string>>, isAdmin:boolean}){
    return(<>
        {!isAdmin && <GlassCard className={"flex gap-3 mb-5 p-3 flex-wrap"}>
            <Search></Search>
            <input value={items} onChange={(e)=>setItems(e.target.value)} className="flex-1 focus:outline-none focus:ring-0 body-text" type="text" placeholder="Search job title"/>
        </GlassCard>
        }

    {isAdmin && <div className="flex gap-3 sm:items-center mb-5 max-sm:flex-col-reverse">
            <GlassCard className={"flex-1 flex gap-3 p-3 flex-wrap"}>
                <Search></Search>
                <input value={items} onChange={(e)=>setItems(e.target.value)} className="flex-1 focus:outline-none focus:ring-0 body-text" type="text" placeholder="Search jobs"/>
            </GlassCard>
            <div className="max-sm:flex-1 flex justify-end">
              <Link href={`/dashboard/jobs/new`} className="rounded-lg"><Button className={"p-5 cursor-pointer"}><BriefcasePlus className="size-5"></BriefcasePlus> New Job</Button></Link>
          </div>
              </div>
              }
    </>
    );
}
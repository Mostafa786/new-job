"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Back({backName , returnTo = null}:{backName:string,returnTo?:string | null}){
    const router = useRouter();
    return(
      typeof returnTo === "object" ?<button onClick={()=>router.back()} className="flex items-center gap-2 body-text text-gray-400 hover:text-white cursor-pointer">
        <ArrowLeft className="size-4" />
        {backName}
      </button>
        // <button className="flex text-black p-2 m-0 cursor-pointer sticky z-50 top-0 bg-white w-min rounded-md" onClick={()=>router.back()}>{backName}</button>
    :<Link href={returnTo!} className="flex items-center gap-2 body-text text-gray-400 hover:text-white">
        <ArrowLeft className="size-4" />
        {backName}
      </Link>);
}
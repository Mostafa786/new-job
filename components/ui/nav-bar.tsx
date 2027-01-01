"use client"
import { Button } from "@/components/ui/button";
import GlassCard from "./glass-card";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({children}:{children: React.ReactNode}) {
  let pathname = usePathname();
  const linksNames = ["Home", "Jobs"];
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <GlassCard className="rounded-none sticky top-0 z-50 h-[10dvh] flex items-center justify-between">
    <nav className="flex-1
      flex items-center justify-between
      px-8 py-5
    ">
      <h1 className="text-2xl font-bold">
        JobHub
      </h1>
<div className="flex gap-6 items-center">
      <div className="flex gap-6 text-foreground/80 items-center">
        {linksNames.map((linksName,index)=>{
          return(
            <Link key={index} className={"rounded-full"} href={`/${linksName != "Home"?"jobs":""}`}>
              {isActive(linksName === "Home"?"/":"/jobs")?<GlassCard className="bg-primary text-background dark:bg-primary/20 dark:text-primary px-4 py-2">{linksName}</GlassCard>:<div className="px-4 py-2 hover:bg-white/30 rounded-2xl border border-transparent hover:border-white/[0.08]">{linksName}</div>}
              </Link>
          );
        })}
        {/* <Link href="/jobs">Find Jobs</Link>
        <Link href="/companies">Companies</Link> */}
      </div>

      {/* <div className="flex">
      <Button onSubmit={()=>{session?handleLogout():null}} variant="outline" className={"p-5"}>
            {session?"Logout":"Login"}
          </Button>

          </div> */}
          {children}
        {/* <Button className="
          bg-purple-600 hover:bg-purple-700
        ">
          Post a Job
        </Button> */}
      </div>
    </nav>
  </GlassCard>
  );
}
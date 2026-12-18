"use client";

import {
  LayoutDashboard,
  Users,
  Briefcase,
  Building2,
  Settings,
  ClipboardPenIcon
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import GlassCard from "./glass-card";
import { usePathname } from "next/navigation";

const links = [
  { name: "Dashboard", icon: LayoutDashboard, link:"/dashboard"},
  { name: "Jobs", icon: Briefcase, link:"/dashboard/jobs"},
  { name: "Applications", icon: ClipboardPenIcon, link:"/dashboard/applications"}
//   { name: "Users2", icon: Users },
//   { name: "Jobs2", icon: Briefcase },
//   { name: "Companies2", icon: Building2 },
//   { name: "Settings2", icon: Settings },
];
const elementChoosenOfSidebarFeatures = "bg-white/10 backdrop-blur-3xl border border-white/20 shadow-lg text-sidebar-foreground text-center"; 
const elementNotChoosenOfSidebarFeatures = "hover:bg-white/10 hover:text-white text-sidebar-ring";
export default function Sidebar() {
  let pathname = usePathname();
  const isActive = (href: string) =>
      href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);
  return (
    <aside>
      <h1 
      className="logo-name py-3 max-md:pl-1 pl-5">
        JobHub
      </h1>

      <nav className="space-y-10 max-md:pl-1 pl-5 pb-5 pt-10">
        {links.map((item,index) => {
          const Icon = item.icon;
          return (
        <Link href={item.link} 
              key={item.name}
              className="flex gap-3 items-center">
            <div className={`max-md:p-2.5 ${isActive(item.name === "Dashboard"?"/dashboard":item.name === "Jobs"?"/dashboard/jobs":"/dashboard/applications")?"max-md:bg-white/10 max-md:backdrop-blur-3xl max-md:border max-md:border-white/20 max-md:shadow-lg":""} max-md:rounded-full`}>
                <Icon size={25} className={`${isActive(item.name === "Dashboard"?"/dashboard":item.name === "Jobs"?"/dashboard/jobs":"/dashboard/applications")?"max-md:text-sidebar-foreground":"max-md:text-sidebar-ring"} md:text-sidebar-foreground`} />
            </div>
            <div className={`items-end
                md:px-4 py-3 rounded-4xl
                transition
                hidden
                md:block
                ${isActive(item.name === "Dashboard"?"/dashboard":item.name === "Jobs"?"/dashboard/jobs":"/dashboard/applications")?elementChoosenOfSidebarFeatures:elementNotChoosenOfSidebarFeatures}
                `}>
              {item.name}
              </div>
              </Link>
          );
        })}
      </nav>
    </aside>
  );
}
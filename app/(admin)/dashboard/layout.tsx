import GlassCard from "@/components/ui/glass-card";
import Sidebar from "@/components/ui/sidebar";
import { Suspense } from "react";

export default function AdminLayout({ children } : {children:React.ReactNode}) {
  return (
    <div className="h-dvh flex 
    overflow-hidden
    bg-white/10
      backdrop-blur-xl
      border border-white/20
      shadow-lg"
      >
      <GlassCard className={"h-full overflow-y-auto overflow-x-hidden shrink-0 rounded-none p-2"}>
      <Suspense fallback={<div>Loading page ...</div>}> <Sidebar /> </Suspense>
        </GlassCard>

      <div className="flex-1 h-full overflow-y-auto">
        <main className="flex min-h-full">
           <div className="w-full"> 
          {children}
          </div>
        </main>
      </div>
    </div>
  );
}
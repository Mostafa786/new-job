import { twMerge } from "tailwind-merge";


type GlassCardType = {
    children: React.ReactNode,
    className:string,
}


export default function GlassCard({children, className = ""}:GlassCardType) {
  return (
    <div className={twMerge(`
      bg-white/[0.06]

        backdrop-blur-4xl

        border
        border-white/[0.08]

        shadow-[0_8px_32px_rgba(0,0,0,0.08)]

        rounded-2xl

        transition-all
        duration-300
      ${className}
    `)}>
      {children}
    </div>
  );
}
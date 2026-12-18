// export default function GlassBackground({ children } : {children:React.ReactNode}) {
//   return (
//     <main className="
//       min-h-dvh
//       bg-gradient-to-br
//       from-[#172554]
//       via-[#4338CA]
//       to-[#7C3AED]
//       relative
//       overflow-hidden
//     ">
//       {/* Background decoration */}
//       <div className="
//         absolute -top-40 -left-40
//         w-96 h-96
//         bg-blue-400/30
//         rounded-full
//         blur-7xl
//       " />

//       <div className="
//         absolute top-1/2 -right-40
//         w-96 h-96
//         bg-purple-400/30
//         rounded-full
//         blur-3xl
//       " />

//       <div className="relative z-10">
//         {children}
//       </div>
//     </main>
//   );
// }



// export default function GlassBackground({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <main
//       className="
//         min-h-dvh
//         relative
//         overflow-hidden
//         transition-colors
//         duration-500

//         /* Light Mode */
//         bg-[#F5F7FA]
//         bg-[radial-gradient(ellipse_at_15%_90%,rgba(139,92,246,0.16),transparent_48%),radial-gradient(ellipse_at_85%_15%,rgba(45,212,191,0.18),transparent_50%),linear-gradient(135deg,#F8FAFC,#EEF2F7)]

//         /* Dark Mode */
//         dark:bg-[#0D1019]
//         dark:bg-[radial-gradient(ellipse_at_15%_90%,rgba(88,28,135,0.30),transparent_48%),radial-gradient(ellipse_at_85%_15%,rgba(13,148,136,0.24),transparent_50%),linear-gradient(135deg,#0D1019,#111827)]
//       "
//     >
//       {/* Purple Glow */}
//       <div
//         className="
//           absolute
//           -bottom-40
//           -left-40
//           w-96
//           h-96
//           rounded-full
//           blur-[120px]
//           bg-purple-400/20
//           dark:bg-purple-700/20
//           pointer-events-none
//         "
//       />

//       {/* Teal Glow */}
//       <div
//         className="
//           absolute
//           -top-40
//           -right-40
//           w-96
//           h-96
//           rounded-full
//           blur-[120px]
//           bg-teal-300/30
//           dark:bg-teal-500/20
//           pointer-events-none
//         "
//       />

//       {/* Content */}
//       <div className="relative z-10">
//         {children}
//       </div>
//     </main>
//   );
// }



export default function GlassBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main
      className="
        min-h-dvh
        relative
        overflow-clip
        transition-colors
        duration-500

        bg-[#F4F5FA]
        bg-[radial-gradient(ellipse_at_10%_90%,rgba(139,92,246,0.16),transparent_50%),radial-gradient(ellipse_at_90%_10%,rgba(45,212,191,0.16),transparent_50%),linear-gradient(135deg,#F8FAFC,#EEF1F8)]

        dark:bg-[#0D1019]
        dark:bg-[radial-gradient(ellipse_at_15%_90%,rgba(88,28,135,0.30),transparent_48%),radial-gradient(ellipse_at_85%_15%,rgba(13,148,136,0.24),transparent_50%),linear-gradient(135deg,#0D1019,#111827)]
      "
    >
      <div className="
        absolute -bottom-40 -left-40
        w-96 h-96
        rounded-full blur-[120px]
        bg-purple-400/20
        dark:bg-purple-700/20
        pointer-events-none
      " />

      <div className="
        absolute -top-40 -right-40
        w-96 h-96
        rounded-full blur-[120px]
        bg-teal-300/25
        dark:bg-teal-500/20
        pointer-events-none
      " />

      <div className="relative z-10">
        {children}
      </div>
    </main>
  );
}

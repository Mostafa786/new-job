import Navbar from "@/components/ui/nav-bar";
import { Suspense } from "react";
export default function PublicLayout({ children }:{children:React.ReactNode}) {
  return (
    <div className="min-h-dvh">
    <Suspense>
        <Navbar />
      </Suspense>
      <main className="">{children}</main>
      </div>
  );
}

// "use client";

// import { useState } from "react";
// import Navbar from "@/components/ui/nav-bar";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [activePage, setActivePage] = useState("");

//   return (
//     <>
//       <Navbar/>

//       <main>
//         {children}
//       </main>
//     </>
//   );
// }
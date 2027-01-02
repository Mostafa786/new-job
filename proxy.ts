import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { auth } from "./auth";

export async function proxy(request:NextRequest){
    const session = await auth();
    const host = request.headers.get('host')?.toLowerCase() ?? "";
    const url= request.nextUrl;
    const pathName = url.pathname;
    console.log("Host :",host);
    console.log("Path Name :",pathName)
    // console.log("Next URL :",url);
    // console.log("Path Name :",pathName);
    // const isAdminHost = host.includes("admin.new-job.mostafax494.workers.dev")

    // const isAdminHost = host === "admin.localhost:3001";
    const isAdminHost = ["admin.localhost:3001", "dev-admin.localhost:3001"].includes(host);
    if(isAdminHost && 
        !pathName.includes("/dashboard")
        // !pathName.includes("/users") &&
        // !pathName.includes("/jobs") &&
        // !pathName.includes("/companies") &&
        // !pathName.includes("/settings")
    ){
        
        console.log("admin : Redirect to dashboard")
        return NextResponse.redirect(new URL('/dashboard', request.url))
    }
    // const isMainDomin = host.includes("new-job.mostafax494.workers.dev") 

    // const isMainDomin = host === "localhost:3001"; 
    // const isMainDomain = ["new-job-seven.vercel.app", "dev.new-job-seven.vercel.app"].includes(host);
    const isMainDomain = ["new-job-seven.vercel.app"].includes(host);


    if(isMainDomain && pathName.includes("/dashboard") && session?.user.role !== "ADMIN"){
        return NextResponse.redirect(new URL('/',request.url))
    }
    return NextResponse.next()
}

export const config = {
    // matcher:'/amazing-jobs/:path*',
    // matcher:['/amazing-jobs/:path*', '/jobs/:path*' , '/dashboard/:path*']
    // matcher:"/:path*"
    matcher:['/((?!v1/api/ |_next/static|_next/image|.*\\.png$|.*\\.svg$|sw\\.js|favicon\\.ico).*)']
}
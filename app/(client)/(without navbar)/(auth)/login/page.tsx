import Link from "next/link";
import GlassCard from "@/components/ui/glass-card";
import LoginForm from "@/components/ui/loginForm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
export default async function LoginPage() {
  return(
    <Suspense>
        <Login/>
    </Suspense>
);
}

async function Login() {
  await connection();
  const session = await auth();
  
  if (session){
    redirect("/");
  }
  return (
    <div className="flex justify-center items-center min-h-dvh p-5">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Welcome back!</h1>
        <p className="body-text text-gray-500 mt-2">Enter your details below to continue</p>
        <LoginForm/>
        <p className="body-text text-center mt-6">
          Don&apos;t have an account yet?{" "}
          <Link href="/signup" className="text-primary hover:underline">Sign up</Link>
        </p>
      </GlassCard>
    </div>
  );
}
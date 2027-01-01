import { redirect } from "next/navigation";
import GlassCard from "@/components/ui/glass-card";
import OtpForm from "@/components/ui/otp-form";
import { Suspense } from "react";

type OtpPageProps = {
  searchParams: Promise<{ email: string }>;
};

export default function OtpPage({ searchParams }: OtpPageProps) {
  return(
    <Suspense>
        <OtpContent searchParams={searchParams}/>
    </Suspense>
);
}

async function OtpContent({ searchParams }:OtpPageProps){
  const { email } = await searchParams;
  console.log(email);
  if (!email) redirect("/forget-password");

  return (
    <div className="flex justify-center items-center min-h-dvh p-5">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Enter the code</h1>
        <p className="body-text text-gray-500 mt-2">
          We sent a 6-digit code to <span className="text-white">{email}</span>
        </p>

        <OtpForm email={email} />
      </GlassCard>
    </div>
  );
}
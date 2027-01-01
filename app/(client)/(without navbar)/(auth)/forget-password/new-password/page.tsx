import { redirect } from "next/navigation";
import GlassCard from "@/components/ui/glass-card";
import NewPasswordForm from "@/components/ui/new-password";
import { Suspense } from "react";

type NewPasswordPageProps = {
  searchParams: Promise<{ email?: string }>;
};

export default async function NewPasswordPage({ searchParams }: NewPasswordPageProps) {
  return(
    <Suspense>
        <NewPasswordContent searchParams={searchParams}/>
    </Suspense>
);
}

async function NewPasswordContent({ searchParams }:NewPasswordPageProps){
  const { email } = await searchParams;

  if (!email) redirect("/forgot-password");

  return (
    <div className="flex justify-center items-center min-h-dvh p-5">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Set a new password</h1>
        <p className="body-text text-gray-500 mt-2">
          Choose a new password
        </p>

        <NewPasswordForm email={email} />
      </GlassCard>
    </div>
  );
}
import Link from "next/link";
import GlassCard from "@/components/ui/glass-card";
import ForgotPasswordForm from "@/components/ui/forget-password-form";

export default function ForgotPasswordPage() {
  return (
    <div className="flex justify-center items-center min-h-dvh p-5">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Forget password</h1>
        <p className="body-text text-gray-500 mt-2">
          Enter your email and we&apos;ll send you a code to reset your password
        </p>

        <ForgotPasswordForm />

        <p className="body-text text-center mt-6">
          Remembered your password?{" "}
          <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </GlassCard>
    </div>
  );
}
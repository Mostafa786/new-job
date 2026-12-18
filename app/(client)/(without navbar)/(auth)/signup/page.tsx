import Link from "next/link";
import GlassCard from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-dvh p-5">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Create your account</h1>
        <p className="body-text text-gray-500 mt-2">Enter your details below to sign up</p>

        <form className="flex flex-col gap-5 mt-8">
        <div className="flex gap-3">
        <div className="flex flex-col gap-2">
            <label htmlFor="firstName" className="body-text text-gray-400">First Name</label>
            <Input id="firstName" placeholder="John" className="h-12 bg-white/5 border-white/10" />
          </div>
        <div className="flex flex-col gap-2">
            <label htmlFor="lastName" className="body-text text-gray-400">Last Name</label>
            <Input id="lastName" placeholder="Doe" className="h-12 bg-white/5 border-white/10" />
          </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="body-text text-gray-400">Email</label>
            <Input id="email" type="email" placeholder="you@example.com" className="h-12 bg-white/5 border-white/10" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="body-text text-gray-400">Password</label>
            <Input id="password" type="password" placeholder="••••••••" className="h-12 bg-white/5 border-white/10" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="body-text text-gray-400">Confirm Password</label>
            <Input id="confirmPassword" type="password" placeholder="••••••••" className="h-12 bg-white/5 border-white/10" />
          </div>

          <Button size="lg" className="w-full h-12 cursor-pointer">Sign up</Button>
        </form>
        <p className="body-text text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </GlassCard>
    </div>
  );
}
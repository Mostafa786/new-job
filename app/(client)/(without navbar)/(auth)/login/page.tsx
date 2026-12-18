import Link from "next/link";
import GlassCard from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
export default function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-dvh p-5">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Welcome back!</h1>
        <p className="body-text text-gray-500 mt-2">Enter your details below to continue</p>

        <form className="flex flex-col gap-5 mt-8">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="body-text text-gray-400">Email</label>
            <Input id="email" type="email" placeholder="you@example.com" className="h-12 bg-white/5 border-white/10" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="body-text text-gray-400">Password</label>
            <Input id="password" type="password" placeholder="••••••••" className="h-12 bg-white/5 border-white/10" />
          </div>

          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2 body-text cursor-pointer">
              <input type="checkbox" className="size-4 accent-primary" />
              Remember me
            </label>
            <Link href="/forget-password" className="body-text text-primary hover:underline">
              Forget password?
            </Link>
          </div>

          <Button size="lg" className="w-full h-12 cursor-pointer">Sign in</Button>
        </form>
  <div className="flex items-center my-5 text-sm text-gray-500">
  <div className="flex-1 h-px bg-gray-500"></div>
  <span className="px-3">or</span>
  <div className="flex-1 h-px bg-gray-500"></div>
</div>
<Button size="lg" variant={"outline"} className="w-full h-12 cursor-pointer">Sign in with Google <Image src="/images/google.png" alt="" width={20} height={20} /> </Button>
        <p className="body-text text-center mt-6">
          Don&apos;t have an account yet?{" "}
          <Link href="/signup" className="text-primary hover:underline">Sign up</Link>
        </p>
      </GlassCard>
    </div>
  );
}
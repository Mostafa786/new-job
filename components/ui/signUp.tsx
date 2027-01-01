'use client'
import { CreateUserActions, UserState } from "@/app/actions/user/user.action";
import { useActionState } from "react";
import GlassCard from "./glass-card";
import { Input } from "./input";
import { Button } from "./button";
import { Loader2 } from "lucide-react";
import Link from "next/link";

export default function SignUpCompontent(){
     const [state,formAction,isPending] = useActionState<UserState,FormData>(CreateUserActions,undefined)
  return (
    <div className="flex justify-center items-center min-h-dvh p-5">
      <GlassCard className="w-full max-w-md p-8 shadow-2xl">
        <h1 className="page-title">Create your account</h1>
        <p className="body-text text-gray-500 mt-2">Enter your details below to sign up</p>

        <form action={formAction} className="flex flex-col gap-5 mt-8">
        <div className="flex gap-3">
        <div className="flex flex-col gap-2">
            {/* <label htmlFor="firstName" className="body-text text-gray-400">First Name</label>
            <Input id="firstName" placeholder="John" className="h-12 bg-white/5 border-white/10" /> */}
      <InputFeatures 
      state={state?.errors?.firstName?.[0]} 
      defaultValue={(state?.values?.firstName as string)} 
      name={"firstName"} labelName="First Name" placeholderName="John"/>
      </div>
        <div className="flex flex-col gap-2">
      <InputFeatures 
      state={state?.errors?.lastName?.[0]} 
      defaultValue={(state?.values?.lastName as string)} 
      name={"lastName"} labelName="Last Name" placeholderName="Doe"/>
          </div>
          </div>
          
          <div className="flex flex-col gap-2">
      <InputFeatures
      type="email"
      state={state?.errors?.email?.[0]} 
      defaultValue={(state?.values?.email as string)} 
      name={"email"} labelName="Email" placeholderName="you@example.com"/>
          </div>

          <div className="flex flex-col gap-2">
        <InputFeatures
        type="password"
        state={state?.errors?.password?.[0]} 
        defaultValue={(state?.values?.password as string)} 
        name={"password"} labelName="Password" placeholderName="••••••••"/>
            {/* <label htmlFor="password" className="body-text text-gray-400">Password</label>
            <Input id="password" type="password" placeholder="••••••••" className="h-12 bg-white/5 border-white/10" /> */}
          </div>

          <div className="flex flex-col gap-2">
        <InputFeatures
        type="password"
        state={state?.errors?.confirmPassword?.[0]} 
        defaultValue={(state?.values?.confirmPassword as string)} 
        name={"confirmPassword"} labelName="Confirm Password" placeholderName="••••••••"/>
          </div>

          <Button type="submit" size="lg" className="w-full h-12 cursor-pointer"disabled={isPending}>
  {isPending ? (
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  ) : (
    "Sign up"
  )}</Button>
        </form>
        <p className="body-text text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </GlassCard>
    </div>
  );
}


const InputFeatures = ({labelName , name , placeholderName , state , defaultValue, type="text"}:{defaultValue:string | undefined, labelName:string, name:string, placeholderName:string, state:string | undefined , type?:string})=>{
  return(
        <div className="flex flex-col gap-2">
        <label htmlFor={labelName.replaceAll(""," ")} className="body-text text-gray-400">{labelName}</label>
        <Input id={labelName.replaceAll(""," ")} error={state} defaultValue={defaultValue} name={name} type={type} placeholder={placeholderName} className="h-12 bg-white/5 border-white/10" />
        </div>
  );
}
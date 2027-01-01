'use client'
import Link from "next/link";
import { Input } from "./input";
import { Button } from "./button";
import Image from "next/image"
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { signIn } from "next-auth/react";
// import { UserState, VerifyUserActions } from "@/app/actions/user/user.action";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { useRouter } from "next/navigation";

export default function LoginForm(){

  const router = useRouter();
    // const [state,formAction,isPending] = useActionState<UserState,FormData>(VerifyUserActions,undefined)
    const [error, setError] = useState<string | null>(null);
    const [isPending, setIsPending] = useState(false);

    async function handleSubmit(formData:FormData){
      setIsPending(true);
      setError(null);
      const result = await signIn("credentials",
      {email:formData.get("email"), 
      password:formData.get("password"),
      redirect:false
      })
      setIsPending(false);
    if(result?.error){
      setError("Invalid email or password");
      return;
    }
router.replace("/");
    }
    return(
    <>
        <form action={handleSubmit} className="flex flex-col gap-5 mt-8">
            <div className="flex flex-col gap-2">
                <InputFeatures
                type="email"
                state={error === null?undefined:"Invalid email"}
                // defaultValue={(state?.values?.email as string)} 
                name={"email"} labelName="Email" placeholderName="you@example.com"/>
            </div>

            <div className="flex flex-col gap-2">
                <InputFeatures
                type="password"
                state={error === null?undefined:"Invalid password"}
                // defaultValue={(state?.values?.password as string)} 
                name={"password"} labelName="Password" placeholderName="••••••••"/>
            {/* <label htmlFor="password" className="body-text text-gray-400">Password</label>
            <Input id="password" type="password" placeholder="••••••••" className="h-12 bg-white/5 border-white/10" /> */}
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

          <Button type="submit" size="lg" className="w-full h-12 cursor-pointer"disabled={isPending}>
  {isPending ? (
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  ) : (
    "Sign In"
  )}</Button>        </form>
  <div className="flex items-center my-5 text-sm text-gray-500">
  <div className="flex-1 h-px bg-gray-500"></div>
  <span className="px-3">or</span>
  <div className="flex-1 h-px bg-gray-500"></div>
</div>
<Button size="lg" variant={"outline"} className="w-full h-12 cursor-pointer" 
  onClick={()=>signIn("google", {redirectTo: "/",})}
>Sign in with Google <Image src="/images/google.png" alt="" width={20} height={20} /> </Button>
</>
    )
}

const InputFeatures = ({labelName , name , placeholderName , state , defaultValue="", type="text"}:{defaultValue?:string , labelName:string, name:string, placeholderName:string, state?:string , type?:string})=>{
  return(
        <div className="flex flex-col gap-2">
        <label htmlFor={labelName.replaceAll(""," ")} className="body-text text-gray-400">{labelName}</label>
        <Input id={labelName.replaceAll(""," ")} error={state} defaultValue={defaultValue} name={name} type={type} placeholder={placeholderName} className="h-12 bg-white/5 border-white/10" />
        </div>
  );
}
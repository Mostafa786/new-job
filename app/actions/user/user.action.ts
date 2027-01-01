'use server'

import { CreateUser, VerifyUser } from "@/services/user/user.service";
import { CreateUserInput } from "@/services/user/user.validation";
import { redirect } from "next/navigation";

export type UserState = {
    errors?:Record<string,string[]>,
    values?:Record<string,unknown>
} | undefined
export async function CreateUserActions(
    prevState:UserState,
    formData:FormData):Promise<UserState>{
    const raw = Object.fromEntries(formData);
    const data = raw as unknown as CreateUserInput

    const result = await CreateUser(data);
    if(!result.success){
        return{
            errors:result.errors,
            values:result.values
        }
    }
    redirect("/login")
}

export async function VerifyUserActions(
    prevState:UserState,
    formData:FormData):Promise<UserState>{
    const raw = Object.fromEntries(formData);
    const data = raw as unknown as CreateUserInput

    const result = await VerifyUser(data);
    if(!result.success){
        return{
            errors:result.errors,
            values:result.values
        }
    }
    redirect("/")
}
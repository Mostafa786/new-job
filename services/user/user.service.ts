'use server'
import { CreateUserInput, createUserSchema, VerifyUserInput, verifyUserSchema } from "./user.validation";
import z from "zod";
import { findOrCreateGoogleUser, findUserByEmail, findUserByEmailWithPassword, saveNewUser } from "@/repositories/user.repository";
import { User } from "@/type";
import { hashPassword , verfiyPassword} from "@/lib/password";

type serviceResult<T> = 
    {success:true;data?:T} |
    {success:false;errors?:Record<string,string[]>,values?:Record<string,unknown>};

export async function CreateUser(input:CreateUserInput)
:Promise<serviceResult<User>>
{
    const validated = createUserSchema.safeParse(input)
    if(!validated.success){
        return{
            success:false,
            errors:z.flattenError(validated.error).fieldErrors,
            values:input
        }
    }
    const {firstName, lastName ,email , password , confirmPassword} = validated.data

    if (password !== confirmPassword){
    return{
        success:false,
        errors:{confirmPassword:["Password don't match"]},
        values:input
        }
    }
    await new Promise(resolve => setTimeout(resolve, Math.floor(Math.random() * 500) + 200));
    const existingUser = await findUserByEmail(validated.data?.email);
    if(existingUser){
        return{
            success:false,
            errors:{email:["Invalid email address"]},
            values:input
        }
    }
    // const data : Omit<User,"id"> & {passwordHash:string} =  {
    //     firstName:firstName,
    //     lastName:lastName,
    //     email:email,
    //     passwordHash:password,
    //     role:"CANDIDATE"
    // }

    const passwordHash = await hashPassword(password)
    const newUser = await saveNewUser(
        {
        firstName:firstName,
        lastName:lastName,
        email:email,
        passwordHash:passwordHash,
        role:"CANDIDATE"
        }
    );
    if(!newUser){
        return{
            success:false,
            errors:{message:["Something have an error when create your account please try again"]},
            values:input
        }
    }
    return {success:true}
}

export async function VerifyUser(input:VerifyUserInput)
:Promise<serviceResult<User>>
{
    const validated = verifyUserSchema.safeParse(input)
    if(!validated.success){
        return{
            success:false,
            errors:z.flattenError(validated.error).fieldErrors,
            values:input
        }
    }
    await new Promise(resolve => setTimeout(resolve, Math.floor(Math.random() * 500) + 200));
    const {email , password } = validated.data

    const verifyUser = await findUserByEmailWithPassword(email);
    if(!verifyUser){
        return{
            success:false,
            errors:{email:["Invalid email address"],password:["Invalid password"]},
            values:input
        }
    }
    const correctPassword = await verfiyPassword(password,verifyUser.passwordHash);
    if(!correctPassword){
        return{
            success:false,
            errors:{email:["Invalid email address"],password:["Invalid password"]},
            values:input
        } 
    }
    return {success:true, data:verifyUser}
}

export async function FindOrCreateGoogleUser(profile: {
    googleId: string;
    email: string;
    firstName: string;
    lastName: string;
}) {
    const result = await findOrCreateGoogleUser(
        {
            ...profile,
            role:"CANDIDATE"
        }
    );
    if(!result){
        return{
            success:false,
            errors:{message:["Something have an error please try again"]},
        }
    }
    return {success:true,data:result}
}
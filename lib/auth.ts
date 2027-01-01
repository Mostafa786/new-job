import { FindOrCreateGoogleUser, VerifyUser } from "@/services/user/user.service";
import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
export const authOptions : NextAuthConfig = {
     basePath: "/v1/api/auth",
    session:{
        strategy:"jwt",
    },
    pages:{
        signIn:"/login",
    },
    providers:[
        Credentials({
            name:"Credentials",
            credentials:{
                email:{label:"Email", type:"email"},
                password:{label:"Password", type:"password"},
            },
            async authorize(credentials){
                const user = await VerifyUser({
                    email: credentials.email as string, 
                    password: credentials.password as string,
                });
                if(!user.success)return null;
                return {
                    id: user.data!.id,
                    email: user.data!.email,
                    name: user.data!.firstName + " " + user.data!.lastName,
                    role: user.data!.role
                };
            }}),
            Google({
                clientId: process.env.AUTH_GOOGLE_ID,
                clientSecret: process.env.AUTH_GOOGLE_SECRET,
            }),
    ],
    callbacks:{
        async jwt({ token, user, account, profile }) {

            // Google Login
            if (account?.provider === "google" && profile) {
        
                const googleProfile = profile as {
                    sub: string;
                    email: string;
                    email_verified: boolean;
                    given_name?: string;
                    family_name?: string;
                    name?: string;
                };
        
                if (!googleProfile.email_verified) {
                    throw new Error("Google email is not verified");
                }
        
                const nameParts = googleProfile.name?.split(" ") ?? [];
        
                const dbUser = await FindOrCreateGoogleUser({
                    googleId: googleProfile.sub,
                    email: googleProfile.email,
                    firstName: googleProfile.given_name ?? nameParts[0] ?? "",
                    lastName: googleProfile.family_name ?? nameParts.slice(1).join(" "),
                });
                
                token.id = dbUser.data!.id;
                token.role = dbUser.data!.role;
            }
        
            // Credentials Login
            else if (user) {
                token.id = user.id;
                token.role = user.role;
            }
        
            return token;
        },
        async session({ session, token }) {
            if (token.id) {
                session.user.id = token.id as string;
                session.user.role = token.role as "CANDIDATE" | "ADMIN";
            }
            return session;
        },
    }
}
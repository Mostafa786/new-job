// import { DefaultSession } from "next-auth";

// type UserRole = "CANDIDATE" | "ADMIN";

// declare module "next-auth" {
//     interface Session {
//         user: {
//             id: string;
//             role: UserRole;
//         } & DefaultSession["user"];
//     }

//     interface User {
//         role: UserRole;
//     }
// }

// declare module "next-auth/jwt" {
//     interface JWT {
//         id: string;
//         role: UserRole;
//     }
// }

// import { DefaultSession } from "next-auth";

// type UserRole = "CANDIDATE" | "ADMIN";

// declare module "next-auth" {
//     interface User {
//         id: string;
//         role: UserRole;
//     }

//     interface Session {
//         user: {
//             id: string;
//             role: UserRole;
//         } & DefaultSession["user"];
//     }
// }

// declare module "next-auth/jwt" {
//     interface JWT {
//         id: string;
//         role: UserRole;
//     }
// }

import { DefaultSession } from "next-auth";

import type {Role} from "./roles"

declare module "next-auth" {
    interface User {
        role: Role;
    }

    interface Session {
        user: {
            id: string;
            role: Role;
        } & DefaultSession["user"];
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        role: Role;
    }
}
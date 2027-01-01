import type {Role} from "./roles"

export interface User {
    id:string;
    firstName:string;
    lastName:string;
    email:string;
    role:Role;
}
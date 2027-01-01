import mongoose ,{Schema} from "mongoose";
import { ROLES } from "@/type/roles";
import { Users } from "lucide-react";

const userSchema = new Schema({
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    },
    
    passwordHash: {
        type: String,
        required: false,
        trim:true
    },
    firstName:{
        type:String,
        required:true,
        trim:true,
    },
    lastName:{
        type:String,
        required:false,
        trim:true,
    },
    role:{
        type:String,
        enum:ROLES,
        required:true,
        default:"CANDIDATE"
    }
},
{ timestamps:true }
);

export const UserModel = mongoose.models.users || mongoose.model("users",userSchema,"users") 
import mongoose , {Schema} from "mongoose";
import { applicationsStatusType } from "@/type";
// const jk  = "underReview" as ApplicationStatus;
const applicationSchema = new Schema({
      candidateId: {type:mongoose.Schema.Types.ObjectId, ref: "Candidate", required:true},
      jobId: {type:mongoose.Schema.Types.ObjectId, ref: "Job", required:true},
      applicantName: {type:String, required:true},
      applicantEmail: {type:String, required:true},
      jobTitle:{type:String,required:true},
      jobCompany:{type:String,required:true},
      cvUrl: {type:String, required:true},
      appliedAgo: {type:String, default:Date.now},
      status: {type:String,enum:applicationsStatusType,required:true},
})

export const applicationModel = mongoose.models.application || mongoose.model("application",applicationSchema,"applications")
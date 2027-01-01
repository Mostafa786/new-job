import mongoose ,{Schema} from "mongoose";

const jobSchema = new Schema({
    title:{type:String,required:true},
    companyName:{type:String,required:true},
    location:{type:String,required:true},
    minSalary:{type:Number,required:true},
    maxSalary:{type:Number,required:true},
    workType:{type:String,required:true},
    about:{type:String,required:true},
    skills:{type:[String],required:true},
    requirements:{type:[String],required:true},
    benfits:{type:[String],required:true},
},
  {
    timestamps: true,
  })

jobSchema.index({
  createdAt: -1,
  _id: -1,
});

export const JobModel = mongoose.models.jobs || mongoose.model("jobs",jobSchema,"jobs")

    // title:string;
    // companyName:string;
    // location:string;
    // minSalary:number;
    // maxSalary:number,
    // workType:string,
    // about:string;
    // skills:string[];
    // requirements: string[];
    // benfits:string[];
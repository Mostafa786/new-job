import {z} from "zod";

export const createJobScheme = z.object({
    title:z.string().min(1,"Title is required"),
    companyName:z.string().min(1,"Company name is required"),
    location:z.string().min(1,"Location is required"),
    minSalary:z.coerce.number().min(1,"Min salary is required"),
    maxSalary:z.coerce.number().min(1,"Max salary is required"),
    workType:z.string().min(1,"Work type is required"),
    // score:z.string().min(1,"Score is required"),
    skills:z.array(z.string()).min(1,"Skills is required"),
    // remainTime: z.string().min(1,"remain is required"),
    // jobType: z.string().min(1,"Title is required"),
    // salary: z.string().min(1,"Title is required"),
    // requirements: z.array(z.string().min(1,"Requirements is required")),
    requirements: z.array(z.string()).min(1,"Requirements is required"),
    about:z.string().min(1,"About is required"),
    benfits:z.array(z.string()).min(1,"Benfits is required")
});

export type createJobInput = z.infer<typeof createJobScheme>;
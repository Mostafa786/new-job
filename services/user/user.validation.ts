import z from "zod"

export const createUserSchema = z.object({
    firstName:z.string().min(1,"First name is required"),
    lastName:z.string().min(1,"Last name is required"),
    email:z.email("Invalid email address").min(1,"email is required"),
    password: z.string().min(8, "Password must be at least 8 characters").max(128,"Password is too long"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
})

export type CreateUserInput = z.infer<typeof createUserSchema>

export const verifyUserSchema = z.object({
    email:z.email("Invalid email address").min(1,"email is required"),
    password: z.string().min(8, "Password must be at least 8 characters").max(128,"Password is too long"),
})

export type VerifyUserInput = z.infer<typeof verifyUserSchema>
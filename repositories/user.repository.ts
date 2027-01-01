import { dbConnect } from "@/lib/db";
import { UserModel } from "@/lib/models/user.model";
import { User } from "@/type";
import { Role } from "@/type/roles";

type UserLean = Omit<User,"id"> & {_id:{toString():string};__v?:number
    createdAt: Date;
    updatedAt: Date;
}


// Mapper function to convert the JobLean to the Job type
function toUser(doc:UserLean):User{
    const {_id, __v, ...rest} = doc;
    return {id:_id.toString(), ...rest};
}

export async function findAllUsers():Promise<User[]>{
    await dbConnect();
    const users = await UserModel.find({}).lean<UserLean[]>();
    return users.map(toUser);
}

export async function findUsersByRole(role:Role):Promise<User[]>{
    await dbConnect();
    const users = await UserModel.find({role}).lean<UserLean[]>();
    return users.map(toUser)
}

export async function saveNewUser(user:Omit<User,"id"> & {passwordHash:string}):Promise<User>{
    await dbConnect();
    const create = await UserModel.create(user);
    return toUser(create.toObject() as UserLean)
}

export async function findUserByEmail(email:string):Promise<User | null>{
    await dbConnect();
    const user = await UserModel.findOne({email:email.toLowerCase()}).lean<UserLean>();
    return user ? toUser(user) : null
}

export async function findUserByEmailWithPassword(email:string):Promise<(User & {passwordHash:string}) | null>{
    await dbConnect();
    const user = await UserModel.findOne({
        email:email.toLowerCase()
    }).lean<UserLean & {passwordHash:string}>();
    if (!user){return null}
    return {
        ...toUser(user),
        passwordHash:user.passwordHash
    }
}
export async function findOrCreateGoogleUser(profile:Omit<User,"id"> & {googleId:string}){
    await dbConnect();

    // Check if Google account already exists
    const existingGoogleUser = await UserModel.findOne({
        googleId: profile.googleId,
    }).lean<UserLean>();

    if (existingGoogleUser) {
        return toUser(existingGoogleUser);
    }
    // Find existing account by verified email
    const user = await UserModel.findOneAndUpdate(
        {
            email: profile.email.toLowerCase(),
        },
        {
            $set: {
                googleId: profile.googleId,
            },
            $setOnInsert: {
                email: profile.email.toLowerCase(),
                firstName: profile.firstName,
                lastName: profile.lastName,
                role: profile.role,
            },
        },
        {
            upsert: true,
            new: true,
            runValidators: true,
        }
    ).lean<UserLean>();

    if (!user){
    const create = await UserModel.create(profile);
    return toUser(create.toObject() as UserLean);
    }
    
    return toUser(user as UserLean);
}
import mongoose, {Mongoose} from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI;


interface MongooseCache {
    conn:Mongoose | null;
    promise:Promise<Mongoose> | null;
}

declare global {
    var mongooseCache : MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache??{
    conn:null,
    promise:null,
}

if(!global.mongooseCache){
    global.mongooseCache = cached;
}

export async function dbConnect(): Promise<Mongoose>{
    // await connection();
    if(cached.conn) return cached.conn;
    if(!MONGODB_URI){
    throw new Error("MONGODB_URI is not defined");
}
    if(!cached.promise){
        cached.promise = mongoose.connect(MONGODB_URI,{
            bufferCommands:false,
        })
    }
    // console.log("Connecting to MongoDB",MONGODB_URI)
    cached.conn = await cached.promise;
    // console.log("Connected to MongoDB",cached.conn);
    return cached.conn;
}
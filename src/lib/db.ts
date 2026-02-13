
import mongoose from "mongoose";
import { connect } from "mongoose"


const mongodbUrl = process.env.MONGODB_URL!;

if(!mongodbUrl){
     console.log("mongo db not found")
     console.log("DEBUG → MONGODB_URL =", process.env.MONGODB_URL);

}

let cached = global.mongoose 
if(!cached){
    cached = global.mongoose={conn:null,promise:null}
}

const connectDb = async()=>{
    if(cached.conn){
        return cached.conn
    }
    if(!cached.promise){
        //cached.promise =  mongoose.connect(mongodbUrl).then((conn)=>conn.connection)
         cached.promise = connect(mongodbUrl).then((c)=>c.connection)
    }
    try{
        const conn = await cached.promise
        return conn
    }catch(error){
        console.log(error)
    }
}

export default connectDb;
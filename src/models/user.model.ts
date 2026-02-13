import mongoose from 'mongoose';
//creating new interface for user
interface IUser{
    _id?:mongoose.Types.ObjectId
    name:string
    email:string
    password?:string
    mobile?:string
    role?:"user"| "deliveryBoy"| "admin"
    image?:string
}
const userSchema= new mongoose.Schema<IUser>({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:false
    },
    mobile:{
        type:String,
        required:false
    },
    role:{
        type:String,
        enum:["user","deliveryBoy","admin"],
        default:"user"
    },
    image:{
        type:String
    }
    
    
},{timestamps:true})

//to avoid model overwrite issue in dev environment
const User = mongoose.models.User ||mongoose.model("User",userSchema)
export default User;
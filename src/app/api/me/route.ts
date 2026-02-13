import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { NextResponse } from "next/server";
import User from "@/models/user.model";

export  async function GET(req:NextRequest){
    try{
        const session = await auth();
        if(!session || !session.user){
            return NextResponse.json(
                {message:"user is not authenticated"},
                {status:400}
            )
        }
        const user = await User.findOne({email:session.user.email}).select("-password")

        if(!user){
            return NextResponse.json(
                {message:"user  not found"},
                {status:400}
            )
        }
        return NextResponse.json(
            user,
            {status:200}
        )
         return NextResponse.json(
                {message:"get me error"},
                {status:400}
            )

    }catch(error){
        return NextResponse.json(
                {message:"get me error  "+ error},
                {status:500}
            )
    }
}
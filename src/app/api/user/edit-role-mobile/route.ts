import connectDb from "@/lib/db";
import { auth } from "@/auth";
import User from "@/models/user.model";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest){
    try{
        await connectDb();
        const {role, mobile} = await req.json();
        const session = await auth();

        const token = await getToken({
      req,
      secret: process.env.AUTH_SECRET,
    });

    if (!token?.email) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }
        const user = await User.findOneAndUpdate({email:session?.user?.email},{
            role, mobile
        })
        if(!user){
            return NextResponse.json(
                {message:"user not found"},
                {status:400})
        }
        return NextResponse.json(
              user,
                {status:200})
    }catch(error){
        return NextResponse.json(
                {message:`edit role and mobile error ${error}`},
                {status:500})
    }
}
export const runtime = "nodejs";

import connectDb from "@/lib/db";
import { auth } from "@/auth";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import uploadOnCloudinary from "@/lib/cloudinary";
import Grocery from "@/models/grocery.model";


export async function POST(req:NextRequest){
    try{
        await connectDb();
        const session = await auth();
        if(session?.user?.role !=="admin"){
            return NextResponse.json(
                {message:"you are not an admin"},
                {status:400}
            )
        }
        //also for images -accesing data in formdata 
        const formData = await req.formData();
        const name =  formData.get("name") as string;
        const category = formData.get("category") as string;
        const unit = formData.get("unit") as string;
        const price= formData.get("price") as string;
        const file = formData.get("image") as Blob | null;


        // let imageUrl
        //  if(file){
        //  imageUrl = await uploadOnCloudinary(file)
        //  }


        if (!file) {
  return NextResponse.json(
    { message: "Image file missing" },
    { status: 400 }
  );
}

const imageUrl = await uploadOnCloudinary(file);

if (!imageUrl) {
  return NextResponse.json(
    { message: "Image upload failed" },
    { status: 500 }
  );
}

        const grocery = await Grocery.create({
           name,price,category,unit,image:imageUrl 
        }) 
         return NextResponse.json(
                grocery,
                {status:200}
            )
    }catch(error){
         return NextResponse.json(
                {message:`add grocery error ${error}`},
                {status:500} //internal server error code is 500
            )
    }
}



// export async function POST(req: NextRequest) {
//   try {
//     await connectDb();

//     const session = await auth();
//     if (session?.user?.role !== "admin") {
//       return NextResponse.json(
//         { message: "You are not an admin" },
//         { status: 403 }
//       );
//     }

//     const formData = await req.formData();

//     const name = formData.get("name") as string;
//     const category = formData.get("category") as string;
//     const unit = formData.get("unit") as string;
//     const price = formData.get("price") as string;
//     const file = formData.get("image") as Blob | null;

//     if (!name || !category || !unit || !price || !file) {
//       return NextResponse.json(
//         { message: "All fields including image are required" },
//         { status: 400 }
//       );
//     }

//     const imageUrl = await uploadOnCloudinary(file);
//     if (!imageUrl) {
//       return NextResponse.json(
//         { message: "Image upload failed" },
//         { status: 400 }
//       );
//     }

//     const grocery = await Grocery.create({
//       name,
//       category,
//       unit,
//       price,
//       image: imageUrl,
//     });

//     return NextResponse.json(grocery, { status: 201 });

//   } catch (error) {
//     console.error("❌ ADD GROCERY ERROR:", error);
//     return NextResponse.json(
//       { message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

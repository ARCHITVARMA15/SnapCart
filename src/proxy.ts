import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
//proxy==midlleware 
export default async function proxy(req:NextRequest){
    
    const {pathname} = req.nextUrl
    console.log(pathname)
    const publicRoutes=["/login","/register","api/auth","/api/user/edit-role-mobile","/favicon.ico","/_next"]
    if(publicRoutes.some((path)=>pathname.startsWith(path))){
        return NextResponse.next()
    }

const token = await getToken({req , secret:process.env.AUTH_SECRET})
    console.log(token)
     console.log(req.url)
    if(!token){
        const loginUrl = new URL("/login",req.url)
        loginUrl.searchParams.set("callbackUrl",req.url)
        return NextResponse.redirect(loginUrl)
    }
//role based access and control 
const role = token.role
if(pathname.startsWith("/user") && role!=="user" ){
  return NextResponse.redirect(new URL("/unauthorised",req.url))
}

if(pathname.startsWith("/delivery") && role!=="delivery" ){
  return NextResponse.redirect(new URL("/unauthorised",req.url))
}

if(pathname.startsWith("/admin") && role!=="admin" ){
  return NextResponse.redirect(new URL("/unauthorised",req.url))
}



return NextResponse.next()
   
}

// Middleware will run for everything EXCEPT:

// export const config = {
//   matcher: [
//     // "/((?!_next|api/auth|favicon.ico|login|register).*)",
//      "/((?!api/auth|favicon.ico|_next|login|register).*)",
//   ],
// };

// export const config = {
//   matcher: [
//     "/((?!api|_next|favicon.ico|login|register).*)",
//   ],
// };  second to latetst one 

export const config = {
  matcher: [
    "/((?!api|_next|favicon.ico|login|register).*)",
  ],
};


// export const config = {
//   matcher: [
//     "/((?!api/auth|api|_next/static|_next/image|favicon.ico).*)",
//   ],
// };
// req--middleware--server
//logic - login register api auth = all can access
//home - only selected people can acces 
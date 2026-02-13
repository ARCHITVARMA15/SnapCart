import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import connectDB from "@/lib/db"
import User from "@/models/user.model"
import bcrypt from "bcryptjs";
import CredentialsProvider from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({

  providers: [
    CredentialsProvider({
        credentials: {
        email: { label: "email" ,type:"email"},
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials){ //always return a user //removed a request from here 

     
            await connectDB()
            const email=credentials.email
            const password = credentials.password as string
            const user = await User.findOne({email})
            if(!user){
                //might give error 
                throw new Error("user does not exist")
            }
            const isMatch= await bcrypt.compare(password,user.password)
            if(!isMatch){
                throw new Error("incorrect password")

            }
            return {
                id:user._id.toString(),
                email:user.email,
                name:user.name,
                role:user.role
               
            }
       
      }
    }),
    Google({
      clientId:process.env.GOOGLE_CLIENT_ID!,
      clientSecret:process.env.GOOGLE_CLIENT_SECRET!
    })
  ],
  callbacks:{
    //token kei andar user ka data daalta hai 
    async signIn({user,account}){
      //cross checing email from google and normal authenticat..if already signed in?
      if(account?.provider=="google"){
        await connectDB()
        let dbUser = await User.findOne({email:user.email})
        if(!dbUser){
           dbUser = await User.create({
            name:user.name,
            email:user.email,
            image:user.image
           })
        }
        //id and role will not be given by the user returned by google
        // user.id=dbUser._id.toString()
        // user.role=dbUser.role
        user.id = dbUser._id.toString();
        user.role = dbUser.role;


      }
      return true
    },
    jwt({token,user,trigger,session}){ //user provided by the Providers
        if(user){
            token.id=user.id,
            token.name=user.name,
            token.email=user.email,
            token.role=user.role
        }
        if(trigger==="update"){
          token.role=session.role
        }

        return token
        //till now->sign in hogya, token generate hogya, token mei user ki details chalei gyi 
    },
    //now creating sessions which will take user data from the tokens 
    session({session,token}) {
        if(session.user){
            session.user.id=token.id as string;
            session.user.name=token.name as string;
            session.user.email=token.email as string;
            session.user.role=token.role as string;
        }
        return session
    },
  },
  pages:{
    signIn:"/login",
    error:"/login"
  },
  session:{
    //two options for stratergy-database or jwt, since we are taking data from sessions in jwt and not from database, we are using "jwt" stratergy 
    strategy:"jwt",
    //maxAge:10*24*60*60*1000 //in milliseconds
  },
  secret:process.env.AUTH_SECRET
})

//export const { handlers, signIn, signOut, auth } = NextAuth(authOptions);
//logic of authorize funtion
//connect db
//email exists?
//password match 


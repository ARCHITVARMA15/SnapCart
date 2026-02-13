
import { auth } from "@/auth";
import EditRoleMobile from "@/components/EditRoleMobile";
import Nav from "@/components/Nav";
import UserDashboard from "@/components/UserDashboard";
import connectDb from "@/lib/db";
import User from "@/models/user.model";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/AdminDashboard";
import DeliveryBoy from "@/components/DeliveryBoy";
import React from "react";
//Home page is a server side component by default


 async function Home() {
  const session = await auth();
  await connectDb();
  // method to access session in backend
  const user = await User.findById(session?.user?.id);
  if(!user){
    redirect("/login");
  }

  const inComplete = !user.mobile || !user.role || (!user.mobile && user.role=="user");
  if (inComplete){
    return <EditRoleMobile/>;
  }

  const plainUser = JSON.parse(JSON.stringify(user))
  console.log(plainUser)
  console.log(user)

  console.log("UserDashboard =", UserDashboard);
console.log("AdminDashboard =", AdminDashboard);
console.log("DeliveryBoy =", DeliveryBoy);

  return (
   <div>
    <div className="min-h-screen ">
    <Nav user={plainUser} />

    {user.role =="user"?(<UserDashboard/>):user.role=="admin"?(<AdminDashboard/>):(<DeliveryBoy/>)}
   
  </div>
   </div>
  );
}


// async function Home() {
//   console.log("🏁 HOME LOADED");

//   const session = await auth();
//   console.log("🔑 SESSION:", session);

//   await connectDb();
//   console.log("📡 DB CONNECTED");

//   if (!session) redirect("/login");

//   const user = await User.findById(session?.user?.id);
//   console.log("👤 USER:", user);

//   const incomplete =
//     !user?.mobile || !user?.role || (!user?.mobile && user?.role === "user");

//   if (incomplete) {
//     console.log("📢 Returning EDIT ROLE COMPONENT");
//     return <EditRoleMobile />;
//   }

//   return <div>HOME PAGE</div>;
// }


export default Home;

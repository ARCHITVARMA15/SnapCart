
import type { Metadata } from "next";

import "./globals.css";
import Provider from "@/provider";
import StoreProvider from "@/redux/StoreProvider";
import InitUser from "@/InitUser";




export const metadata: Metadata = {
  title: "Snapcart | 10 minutes grocery Delivery App",
  description: "10 minutes grcery Delivery App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  console.log("StoreProvider:", StoreProvider);
console.log("InitUser:", InitUser);

  return (
    <html lang="en">
      <body className="w-full min-h-screen bg-gradient-to-b from-green-200 to-white">
         
      <Provider>
       <StoreProvider>
          <InitUser />
           {children}
        </StoreProvider>
        </Provider>
        
        
      </body>
    </html>
  );
}


// import type { Metadata } from "next";
// import "./globals.css";
// import AppProviders from "./providers";

// export const metadata: Metadata = {
//   title: "Snapcart",
//   description: "10 minute grocery delivery",
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body className="w-full min-h-screen bg-gradient-to-b from-green-200 to-white">
//         <AppProviders>{children}</AppProviders>
//       </body>
//     </html>
//   );
// }

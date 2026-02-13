"use client";

import Provider from "@/provider"; // next-auth
import StoreProvider from "@/redux/StoreProvider";
import InitUser from "@/InitUser";

 function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <Provider>
        <InitUser />
        {children}
      </Provider>
    </StoreProvider>
  );
}

export default AppProviders

"use client"
import { SessionProvider } from 'next-auth/react'
import React from 'react'

function Provider({children}:{children:React.ReactNode}){
    return(
        <SessionProvider>{children}</SessionProvider>
    )
}
export  default Provider 

//this is how you use server componenet inside a client coponent
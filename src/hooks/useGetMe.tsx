// "use client"

// import React from 'react';
// import { useEffect } from 'react';
// import axios from 'axios';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '@/redux/store';
// import { setUserData } from '@/redux/userSlice';

// function useGetMe() {
//     const dispatch = useDispatch<AppDispatch>();

//    useEffect(()=>{
//     const getMe = async()=>{
//         try{
//             const result= await axios.get("/api/me")
//             dispatch(setUserData(result.data))
//         }catch(error){
//             console.log(error)
//         }
//     }
//     getMe()
//    },[])
// }

// export default useGetMe;


// "use client";

// import { useEffect } from "react";
// import axios from "axios";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState, AppDispatch } from "@/redux/store";
// import { setUserData } from "@/redux/userSlice";

// function useGetMe() {
//   const dispatch = useDispatch<AppDispatch>();
//   const user = useSelector((state: RootState) => state.user.user);

//   useEffect(() => {
//     if (user) return; // 🔒 REQUIRED GUARD

//     const getMe = async () => {
//       try {
//         const result = await axios.get("/api/me");
//         dispatch(setUserData(result.data));
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     getMe();
//   }, [user, dispatch]);
// }

// export default useGetMe;







"use client";

import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { setUserData } from "@/redux/userSlice";

function useGetMe() {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (user) return; // 🔒 REQUIRED GUARD

    const getMe = async () => {
      try {
        const result = await axios.get("/api/me");
        dispatch(setUserData(result.data));
      } catch (error) {
        console.log(error);
      }
    };

    getMe();
  }, [user, dispatch]);
}

export default useGetMe;

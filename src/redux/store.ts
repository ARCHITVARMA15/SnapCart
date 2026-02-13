
// import { configureStore } from "@reduxjs/toolkit";
// import userSlice from "./userSlice";
// import cartSlice from "./cartSlice";
// export const store = configureStore({
//     reducer:{
//         user:userSlice,
//         cart:cartSlice
//     }
// })

// // Infer the `RootState` and `AppDispatch` types from the store itself
// export type RootState = ReturnType<typeof store.getState>
// // Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
// export type AppDispatch = typeof store.dispatch







"use client";

import { configureStore, combineReducers } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import cartSlice from "./cartSlice";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage

/* ------------------ ROOT REDUCER ------------------ */
const rootReducer = combineReducers({
  user: userSlice,
  cart: cartSlice,
});

/* ------------------ PERSIST CONFIG ------------------ */
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart"], // 👈 ONLY cart is persisted
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

/* ------------------ STORE ------------------ */
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

/* ------------------ TYPES ------------------ */
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;



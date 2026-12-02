import { configureStore } from "@reduxjs/toolkit";
import leavesReducer from "../features/leaves/leavesSlice"

export const store=configureStore({
    reducer:{
        leaves:leavesReducer,
    },
});

export type RootState=ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch;



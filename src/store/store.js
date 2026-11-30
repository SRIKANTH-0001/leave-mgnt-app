import { configureStore } from "@reduxjs/toolkit";
import leavesReducer from "../features/leaves/leavesSlice"

export const store=configureStore({
    reducer:{
        leaves:leavesReducer,
    },
});


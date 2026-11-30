import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    addLeave,
    deleteLeave,
    getLeaves,
    getLeaveTypes,
    updateLeaveStatus as updateLeaveStatusApi,
} from "../../api";

const initialState={
    items:[],
    leaveTypes:[],
    status:"idle",
    error:null,
    leaveTypesStatus:"idle",
    leaveTypesError:null,
    applyStatus:"idle",
    applyError:null,
    cancelStatus:"idle",
    cancelError:null,
    reviewStatus:"idle",
    reviewError:null,
}

export const fetchLeaves=createAsyncThunk("leaves/fetchLeaves",async()=>getLeaves()) ;
export const fetchLeaveTypes=createAsyncThunk("leaves/fetchLeaveTypes",async()=>getLeaveTypes());
export const applyLeave=createAsyncThunk("leaves/applyLeave",async(newLeave)=>addLeave(newLeave));
export const cancelLeave=createAsyncThunk("leaves/cancelLeave",async(leaveId)=>{
    await deleteLeave(leaveId);
    return leaveId;
});
export const updateLeaveStatus=createAsyncThunk("leaves/updateLeaveStatus",async({leaveId,status})=>{
    const updatedLeave=await updateLeaveStatusApi(leaveId,status);
    return updatedLeave;
});


const leavesSlice=createSlice({
    name:"leaves",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchLeaves.pending,(state)=>{
            state.status="loading";
            state.error=null;
        }).addCase(fetchLeaves.fulfilled,(state,action)=>{
            state.status="succeeded";
            state.items=action.payload;
        }).addCase(fetchLeaves.rejected,(state,action)=>{
            state.status="failed";
            state.error=action.error.message ??"Failed to load leaves";
        }).addCase(fetchLeaveTypes.pending,(state)=>{
            state.leaveTypesStatus="loading";
            state.leaveTypesError=null;
        }).addCase(fetchLeaveTypes.fulfilled,(state,action)=>{
            state.leaveTypesStatus="succeeded";
            state.leaveTypes=action.payload;
        }).addCase(fetchLeaveTypes.rejected,(state,action)=>{
            state.leaveTypesStatus="failed";
            state.leaveTypesError=action.error.message ?? "Failed to load Leave Types";
        }).addCase(applyLeave.pending,(state)=>{
            state.applyStatus="loading";
            state.applyError=null;
        }).addCase(applyLeave.fulfilled,(state,action)=>{
            state.applyStatus="succeeded";
            state.items.push(action.payload);
        }).addCase(applyLeave.rejected,(state,action)=>{
            state.applyStatus="failed";
            state.applyError=action.error.message ?? "Failed to apply leave"
        }).addCase(cancelLeave.pending,(state)=>{
            state.cancelStatus="loading";
            state.cancelError=null;
        }).addCase(cancelLeave.fulfilled,(state,action)=>{
            state.cancelStatus="succeeded";
            state.items=state.items.filter((leave)=>String(leave.id)!==String(action.payload));
        }).addCase(cancelLeave.rejected,(state,action)=>{
            state.cancelStatus="failed";
            state.cancelError=action.error.message??"Failed to cancel leave";
        }).addCase(updateLeaveStatus.pending,(state)=>{
            state.reviewStatus="loading";
            state.reviewError=null;
        }).addCase(updateLeaveStatus.fulfilled,(state,action)=>{
            state.reviewStatus="succeeded";
            state.items=state.items.map((leave)=>String(leave.id)===String(action.payload.id)?action.payload:leave);
        }).addCase(updateLeaveStatus.rejected,(state,action)=>{
            state.reviewStatus="failed";
            state.reviewError=action.error.message??"Failed to update leave status";
        })
    }
});




export default leavesSlice.reducer


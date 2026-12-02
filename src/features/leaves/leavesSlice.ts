import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    addLeave,
    deleteLeave,
    getLeaves,
    getLeaveTypes,
    updateLeaveStatus as updateLeaveStatusApi,
} from "../../api";
import type { Leave, LeaveStatus, LeaveType } from "../../types/leave";
import type { RootState } from "../../store/store";

type RequestStatus = "idle" | "loading" | "succeeded" | "failed";

interface LeavesState {
    items: Leave[];
    leaveTypes: LeaveType[];
    status: RequestStatus;
    error: string | null;
    leaveTypesStatus: RequestStatus;
    leaveTypesError: string | null;
    applyStatus: RequestStatus;
    applyError: string | null;
    cancelStatus: RequestStatus;
    cancelError: string | null;
    reviewStatus: RequestStatus;
    reviewError: string | null;
}

const initialState: LeavesState = {
    items: [],
    leaveTypes: [],
    status: "idle",
    error: null,
    leaveTypesStatus: "idle",
    leaveTypesError: null,
    applyStatus: "idle",
    applyError: null,
    cancelStatus: "idle",
    cancelError: null,
    reviewStatus: "idle",
    reviewError: null,
}

export const fetchLeaves = createAsyncThunk<Leave[], void>("leaves/fetchLeaves", async () => getLeaves());

export const fetchLeaveTypes = createAsyncThunk<LeaveType[], void>("leaves/fetchLeaveTypes", async () => getLeaveTypes());

export const applyLeave = createAsyncThunk<Leave, Omit<Leave, "id" | "status">, { state: RootState }>("leaves/applyLeave",
    async (newLeave, { getState }) => {
        const leaves = getState().leaves.items;
        const numericIds = leaves.map((leave) => Number(leave.id)).filter((id) => Number.isSafeInteger(id));
        const nextId = Math.max(leaves.length, ...numericIds) + 1;
        const completeLeave: Leave = {
            ...newLeave,
            id: String(nextId),
            status: "Pending"
        }
        return addLeave(completeLeave)
    }
);
export const cancelLeave = createAsyncThunk<string, string>("leaves/cancelLeave", async (leaveId) => {
    await deleteLeave(leaveId);
    return leaveId;
});
export const updateLeaveStatus = createAsyncThunk<Leave, { leaveId: string; status: LeaveStatus }>("leaves/updateLeaveStatus", async ({ leaveId, status }) => {
    const updatedLeave = await updateLeaveStatusApi(leaveId, status);
    return updatedLeave;
});


const leavesSlice = createSlice({
    name: "leaves",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchLeaves.pending, (state) => {
            state.status = "loading";
            state.error = null;
        }).addCase(fetchLeaves.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.items = action.payload;
        }).addCase(fetchLeaves.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? "Failed to load leaves";
        }).addCase(fetchLeaveTypes.pending, (state) => {
            state.leaveTypesStatus = "loading";
            state.leaveTypesError = null;
        }).addCase(fetchLeaveTypes.fulfilled, (state, action) => {
            state.leaveTypesStatus = "succeeded";
            state.leaveTypes = action.payload;
        }).addCase(fetchLeaveTypes.rejected, (state, action) => {
            state.leaveTypesStatus = "failed";
            state.leaveTypesError = action.error.message ?? "Failed to load Leave Types";
        }).addCase(applyLeave.pending, (state) => {
            state.applyStatus = "loading";
            state.applyError = null;
        }).addCase(applyLeave.fulfilled, (state, action) => {
            state.applyStatus = "succeeded";
            state.items.push(action.payload);
        }).addCase(applyLeave.rejected, (state, action) => {
            state.applyStatus = "failed";
            state.applyError = action.error.message ?? "Failed to apply leave"
        }).addCase(cancelLeave.pending, (state) => {
            state.cancelStatus = "loading";
            state.cancelError = null;
        }).addCase(cancelLeave.fulfilled, (state, action) => {
            state.cancelStatus = "succeeded";
            state.items = state.items.filter((leave) => String(leave.id) !== String(action.payload));
        }).addCase(cancelLeave.rejected, (state, action) => {
            state.cancelStatus = "failed";
            state.cancelError = action.error.message ?? "Failed to cancel leave";
        }).addCase(updateLeaveStatus.pending, (state) => {
            state.reviewStatus = "loading";
            state.reviewError = null;
        }).addCase(updateLeaveStatus.fulfilled, (state, action) => {
            state.reviewStatus = "succeeded";
            state.items = state.items.map((leave) => String(leave.id) === String(action.payload.id) ? action.payload : leave);
        }).addCase(updateLeaveStatus.rejected, (state, action) => {
            state.reviewStatus = "failed";
            state.reviewError = action.error.message ?? "Failed to update leave status";
        })
    }
});




export default leavesSlice.reducer


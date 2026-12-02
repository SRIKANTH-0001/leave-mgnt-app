import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../store/store";
import type { Leave, LeaveStatus, LeaveType, LeaveBalance, LeaveTypeId } from "../../types/leave";

const selectItems = (state: RootState): Leave[] => state.leaves.items;
const selectLeaveTypes = (state: RootState): LeaveType[] => state.leaves.leaveTypes;

export const selectLeavesByStatus = (state: RootState, status: LeaveStatus): Leave[] =>
  selectItems(state).filter((leave) => leave.status === status);

export const selectRecentLeaves = createSelector(
  [selectItems],
  (leaves): Leave[] => [...leaves].sort((a, b) => b.from.localeCompare(a.from))
);

export const selectLeaveBalance = createSelector(
  [selectItems, selectLeaveTypes],
  (leaves, leaveTypes): Record<LeaveTypeId, LeaveBalance> => {
    const approvedLeaves = leaves.filter((leave) => leave.status === "Approved");

    const balances: Record<LeaveTypeId, LeaveBalance> = {
      casual: { total: 0, approved: 0, left: 0 },
      sick: { total: 0, approved: 0, left: 0 },
      earned: { total: 0, approved: 0, left: 0 },
    }

    for (const leaveType of leaveTypes) {
      const approved = approvedLeaves.filter((leave) => leave.type === leaveType.id).reduce((sum, leave) => sum + leave.days, 0);

      balances[leaveType.id] = {
        total: leaveType.total,
        approved,
        left: leaveType.total - approved,
      };
    }

    return balances;
  }
);

export const selectTotalTakenDays = createSelector(
  [selectItems], (leaves): number => leaves
    .filter((leave) => leave.status === "Approved")
    .reduce((sum, leave) => sum + leave.days, 0)
  );


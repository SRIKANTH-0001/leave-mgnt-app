import { createSelector } from "@reduxjs/toolkit";

const selectItems = (state) => state.leaves.items;
const selectLeaveTypes = (state) => state.leaves.leaveTypes;

export const selectLeavesByStatus = (state, status) =>
  selectItems(state).filter((leave) => leave.status === status);

export const selectRecentLeaves = createSelector(
  [selectItems],
  (leaves) => [...leaves].sort((a, b) => b.from.localeCompare(a.from))
);

export const selectLeaveBalance = createSelector(
  [selectItems, selectLeaveTypes],
  (leaves, leaveTypes) => {
    const approvedLeaves = leaves.filter((leave) => leave.status === "Approved");
    const totalTakenDays = approvedLeaves.reduce((sum, leave) => sum + leave.days, 0);

    const balances = leaveTypes.map((leaveType) => {
      const approvedDays = approvedLeaves
        .filter((leave) => leave.type === leaveType.name)
        .reduce((sum, leave) => sum + leave.days, 0);
      const daysLeft = leaveType.total - approvedDays;

      return {
        id: leaveType.id,
        label: `${leaveType.name} leave`,
        color: { casual: "purple", sick: "teal", earned: "green" }[leaveType.id],
        total: leaveType.total,
        approvedDays,
        daysLeft,
        value: daysLeft,
        detail: `left of ${leaveType.total}`,
        progress: Math.max(0, Math.min(100, (daysLeft / leaveType.total) * 100)),
      };
    });

    balances.push({
      id: "taken",
      label: "Taken this year",
      value: totalTakenDays,
      detail: "days approved",
      progress: Math.min(100, (totalTakenDays / 30) * 100),
      color: "orange",
    });

    return { balances, totalTakenDays };
  }
);
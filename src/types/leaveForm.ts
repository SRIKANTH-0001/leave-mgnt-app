import type { LeaveTypeId } from "./leave";

export type ApplyFormData = {
    type: LeaveTypeId | "";
    from: string;
    to: string;
    reason: string;
};

export type ApplyErrorKey = keyof ApplyFormData | "days" | "overlap";
export type ApplyErrors = Partial<Record<ApplyErrorKey, string>>;
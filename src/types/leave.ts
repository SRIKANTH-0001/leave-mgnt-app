export type LeaveStatus="Pending"|"Approved"|"Rejected";
export type LeaveTypeId="casual"|"sick"|"earned";
export type Leave={
    id:string,
    type:LeaveTypeId,
    from:string,
    to:string,
    days:number,
    reason:string,
    status:LeaveStatus
}

export type LeaveType={
    id:LeaveTypeId,
    name:string,
    total:number
}

export type LeaveBalance={
    total:number,
    approved:number,
    left:number
}


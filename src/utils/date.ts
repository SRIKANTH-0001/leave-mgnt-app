export const calculateLeaveDays = (from:string, to:string):number => {
    const fromDate=new Date(from);
    const toDate=new Date(to);
    const timeDiff = toDate.getTime() - fromDate.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
    return daysDiff;
}
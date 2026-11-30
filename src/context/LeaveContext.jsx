import { createContext, useContext, useEffect, useState } from "react";
import { getLeaves, getLeaveTypes,addLeave, deleteLeave,updateLeaveStatus} from "../api";

export const LeaveContext = createContext(null);

const sortLeavesByLatestStartDate = (leaves) =>
    [...leaves].sort((first, second) => second.from.localeCompare(first.from));

export function LeaveProvider({ children }) {
    const [leaves, setLeaves] = useState([]);
    const [leaveTypes, setLeaveTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        const loadData = async () => {
            try {
               const [leavesData,leaveTypesData] = await Promise.all([getLeaves(), getLeaveTypes()]);
               setLeaves(sortLeavesByLatestStartDate(leavesData));
               setLeaveTypes(leaveTypesData);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    const applyLeave = async (newLeave) => {
        const addedLeave = await addLeave(newLeave);
        setLeaves((previousLeaves) =>
            sortLeavesByLatestStartDate([...previousLeaves, addedLeave])
        );
        return addedLeave;
    };

    const cancelLeave = async (id) => {
        await deleteLeave(id);
        setLeaves((previousLeaves) =>
            previousLeaves.filter((leave) => String(leave.id) !== String(id))
        );
        return true;
    };

    const reviewLeave = async (id, status) => {
        const updatedLeave = await updateLeaveStatus(id, status);
        setLeaves((previousLeaves) =>
            previousLeaves.map((leave) =>
                String(leave.id) === String(id) ? updatedLeave : leave
            )
        );
        return updatedLeave;
    };

    const approveLeave = (id) => reviewLeave(id, "Approved");
    const rejectLeave = (id) => reviewLeave(id, "Rejected");

    return(
        <LeaveContext.Provider value={{
            leaves,
            leaveTypes,
            loading,
            error,
            applyLeave,
            cancelLeave,
            approveLeave,
            rejectLeave,
        }}>
            {children}
        </LeaveContext.Provider>
    )
}

export function useLeaves(){
    const context=useContext(LeaveContext);

    if(context===null){
        throw new Error("useLeaves must be used inside LeaveProvider")
    }

    return context;
}




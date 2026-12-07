import  type { Leave, LeaveType ,LeaveStatus} from "./types/leave";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:3001").replace(/\/+$/, "")

export const getLeaves = async ():Promise<Leave[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/leaves`);

        if (!response.ok) {
            throw new Error(`Loading Leaves Failed ${response.status}`);
        } else {
            const data:Leave[] = await response.json();
            return data;
        }
    } catch (error) {
        const message=error instanceof Error?error.message:String(error);
        throw new Error("Could not load leaves: \n\n" + message)
    }
}

export const getLeaveTypes = async (): Promise<LeaveType[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/leaveTypes`);

        if (!response.ok) {
            throw new Error(`Loading Leave Types Failed ${response.status}`);
        } else {
            const data:LeaveType[] = await response.json();
            return data;
        }
    }
    catch (error) {
        const message=error instanceof Error?error.message:String(error);
        throw new Error("Could not load leave types: \n\n" + message)
    }
}

export const addLeave = async (leave:Leave):Promise<Leave> => {

    try {
        const response = await fetch(`${API_BASE_URL}/leaves`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(leave)
        });

        if (!response.ok) {
            throw new Error(`Failed to Add leaves. Request exits with code ${response.status}`);
        } else {
            const data:Leave = await response.json();
            return data;
        }
    } catch (error) {
        const message=error instanceof Error?error.message:String(error);
        throw new Error("Could not add leave: \n\n" + message);
    }

}

export const deleteLeave = async (leaveId:string):Promise<void> => {
    try {
        const response = await fetch(`${API_BASE_URL}/leaves/${leaveId}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error(`Failed to delete leave. Request exits with code ${response.status}`);
        }
    } catch (error) {
        const message=error instanceof Error?error.message:String(error);
        throw new Error("Could not delete leave:\n\n" + message);
    }
}

export const updateLeaveStatus = async (leaveId:string, status:LeaveStatus):Promise<Leave> => {
    try {
        const response = await fetch(`${API_BASE_URL}/leaves/${leaveId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        })

        if (!response.ok) {
            throw new Error(`Could not update the Leave status. Request exits with status code ${response.status}`);
        } else {
            const data:Leave = await response.json();
            return data;
        }
    } catch (error) {
        const message=error instanceof Error?error.message:String(error);
        throw new Error("Could not Update the Leave! \n\n" + message);
    }
}


export const getLeaveById = async (id:string):Promise<Leave|null> => {
    
    try {
        const response = await fetch(`${API_BASE_URL}/leaves/${id}`);
        if (response.status === 404) {
            return null;
        }

        if (!response.ok) {
            throw new Error(`Can't fetch the data!`)
        } else {
            const data:Leave = await response.json();
            return data;
        }
    } catch (error) {
        const message=error instanceof Error?error.message:String(error);
        throw new Error(`Error in fetching data \n\n` + message);
    }
}
import { useState } from 'react'
import LeaveTable, { type LeaveFilter } from '../components/LeaveTable.tsx'
import { useSearchParams } from 'react-router-dom'
import { useAppDispatch,useAppSelector } from '../store/hooks.ts'
import { cancelLeave, updateLeaveStatus } from '../features/leaves/leavesSlice'
import { selectRecentLeaves } from '../features/leaves/leaveSelectors'
import type { LeaveStatus } from '../types/leave'

const isLeaveStatus = (value: string | null): value is LeaveStatus =>
  value === "Pending" || value === "Approved" || value === "Rejected"

const History = () => {
    const dispatch = useAppDispatch()
    const leaves = useAppSelector(selectRecentLeaves)
    const [searchParams, setSearchParams] = useSearchParams()
    const [actionError, setActionError] = useState('')
    const statusParam = searchParams.get("status")
    const statusFilter = isLeaveStatus(statusParam) ? statusParam : null
    const filteredLeaveHistory = statusFilter ? leaves.filter(leave => leave.status === statusFilter) : leaves;

    const onFilterChange = (status:LeaveFilter) => {
        const newSearchParams = new URLSearchParams(searchParams);
        if(status === 'All'){
            newSearchParams.delete('status');
        } else {
            newSearchParams.set('status', status);
        }
        setSearchParams(newSearchParams);
    };

    const handleCancel = async (id:string) => {
        setActionError('')
        try {
            await dispatch(cancelLeave(id)).unwrap()
            setSearchParams({})
        } catch (error) {
            const message=error instanceof Error?error.message:String(error);
            setActionError(message)
        }
    };

    const handleReview = async (id:string, status:LeaveStatus) => {
        setActionError('')
        try {
            await dispatch(updateLeaveStatus({ leaveId: id, status })).unwrap()
        } catch (error) {
            const message=error instanceof Error?error.message:String(error);
            setActionError(message)
        }
    };

    const activeFilter: LeaveFilter = statusFilter ?? "All"

  return (
    <main className="mx-auto mt-7 mb-14 w-[calc(100%-64px)] max-w-[1080px] max-[641px]:mt-7 max-[641px]:w-[calc(100%-40px)] max-[391px]:w-[calc(100%-32px)]">
      {actionError && <p className="mb-3 text-[12px] leading-[normal] text-[#b42318]" role="alert">{actionError}</p>}
      <LeaveTable
        leaveHistory={filteredLeaveHistory}
        onCancel={handleCancel}
        onReview={handleReview}
        onFilterChange={onFilterChange}
        activeFilter={activeFilter}
      />
    </main>
  )
}

export default History
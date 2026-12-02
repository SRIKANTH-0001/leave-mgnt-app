import type { LeaveStatus } from "../types/leave"

type StatusBadgeProps = { status: LeaveStatus }

const statusColorClasses: Record<LeaveStatus, string> = {
  Approved: "bg-[#dcfce7] text-[#13833f]",
  Pending: "bg-[#fff1c2] text-[#b45309]",
  Rejected: "bg-[#fee2e2] text-[#d11a1a]",
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const colorClasses = statusColorClasses[status] || ""

  return (
    <span className={`inline-flex min-w-[59px] justify-center rounded-full px-[9px] py-1 text-[11px] font-bold ${colorClasses}`}>
      {status}
    </span>
  )
}

export default StatusBadge

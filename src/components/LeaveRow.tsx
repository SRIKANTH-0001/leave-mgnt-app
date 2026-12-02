import { Link } from "react-router-dom"
import StatusBadge from "./StatusBadge"
import type { Leave, LeaveStatus } from "../types/leave"

const linkClass = "block text-inherit no-underline hover:text-[#4034b5] focus-visible:rounded-[3px] focus-visible:outline-2 focus-visible:outline-[#4034b5] focus-visible:outline-offset-2"
const cellClass = "h-[43px] whitespace-nowrap border-b border-[#edf0f7] p-2 max-[641px]:h-16 max-[641px]:overflow-hidden max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[14px] max-[641px]:text-ellipsis max-[391px]:text-[12px]"
const cancelButtonClass = "cursor-pointer rounded-md border border-[#f0caca] bg-white px-[9px] py-[5px] text-[11px] font-semibold text-[#b42318] hover:bg-[#fff1f0] focus-visible:outline-2 focus-visible:outline-[#4034b5] focus-visible:outline-offset-2"
const reviewButtonClass = "cursor-pointer rounded-md border-0 px-2 py-[5px] text-[11px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-[#4034b5] focus-visible:outline-offset-2"

function formatDate(dateString:string) {
    const [year, month, day] = dateString.split("-").map(Number)
    return new Date(year, month - 1, day).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    })
}

type LeaveRowProps = {
  leave: Leave;
  onCancel: (id: string) => void;
  onReview: (id: string, status: LeaveStatus) => void;
}

const LeaveRow = ({ leave, onCancel, onReview }: LeaveRowProps) => (
    <tr>
        <td className={`${cellClass} w-auto font-bold max-[641px]:w-[16%]`}>
            <Link className={linkClass} to={`/leave/${leave.id}`}>{leave.type}</Link>
        </td>
        <td className={`${cellClass} max-[641px]:w-[24%]`}><Link className={linkClass} to={`/leave/${leave.id}`}>{formatDate(leave.from)}</Link></td>
        <td className={`${cellClass} max-[641px]:w-[24%]`}><Link className={linkClass} to={`/leave/${leave.id}`}>{formatDate(leave.to)}</Link></td>
        <td className={`${cellClass} text-center max-[641px]:w-[10%]`}><Link className={linkClass} to={`/leave/${leave.id}`}>{leave.days}</Link></td>
        <td className={`${cellClass} max-[641px]:hidden`}><Link className={linkClass} to={`/leave/${leave.id}`}>{leave.reason}</Link></td>
        <td className={`${cellClass} max-[641px]:hidden`}>
            <Link className={linkClass} to={`/leave/${leave.id}`}>
                <StatusBadge status={leave.status} />
            </Link>
        </td>
        <td className={`${cellClass} max-[641px]:w-[26%]`}>
            {leave.status === "Pending" && (
                <div className="flex items-center gap-[5px]">
                    <button className={`${reviewButtonClass} bg-[#168a46]`} type="button" onClick={() => onReview(leave.id, "Approved")}>
                        Approve
                    </button>
                    <button className={`${reviewButtonClass} bg-[#d11a1a]`} type="button" onClick={() => onReview(leave.id, "Rejected")}>
                        Reject
                    </button>
                    <button className={cancelButtonClass} type="button" onClick={() => onCancel(leave.id)}>
                        Cancel
                    </button>
                </div>
            )}
        </td>
    </tr>
)

export default LeaveRow

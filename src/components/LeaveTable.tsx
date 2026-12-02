import LeaveRow from "./LeaveRow.tsx"
import type { Leave, LeaveStatus } from "../types/leave"


const filters:LeaveFilter[] = ["All", "Approved", "Pending", "Rejected"]
const panelClass = "min-w-0 rounded-xl border border-[#dfe3f1] bg-white p-[22px] max-[641px]:rounded-[18px] max-[641px]:p-6 max-[391px]:p-[18px]"
const tableClass = "w-full border-collapse text-left text-[12px] leading-[normal] text-[#201d51] max-[641px]:min-w-[650px] max-[641px]:table-fixed max-[641px]:text-[15px]"
const headerClass = "sticky top-0 z-[1] whitespace-nowrap border-b border-[#dfe3f1] bg-white px-2 pt-[9px] pb-[11px] text-left text-[10px] font-semibold text-[#74799a] max-[641px]:h-[50px] max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[13px]"
const mobileCell = "h-[43px] whitespace-nowrap border-b border-[#edf0f7] p-2 max-[641px]:h-16 max-[641px]:overflow-hidden max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[14px] max-[641px]:text-ellipsis max-[391px]:text-[12px]"

type LeaveTableProps = {
  leaveHistory: Leave[];
  activeFilter: LeaveFilter;
  onFilterChange: (filter: LeaveFilter) => void
  onCancel: (id: string) => void
  onReview: (id: string, status: LeaveStatus) => void
}

export type LeaveFilter = "All" | LeaveStatus

const LeaveTable = ({ leaveHistory, activeFilter, onFilterChange, onCancel, onReview }: LeaveTableProps) => (
    <section className={panelClass}>
        <h2 className="mb-[17px] text-[16px] leading-[normal] font-bold max-[641px]:mb-[25px] max-[641px]:text-[24px]">Leave history</h2>
        <div className="mb-[14px] flex flex-wrap gap-[7px] max-[641px]:mb-[18px] max-[641px]:gap-2" role="group" aria-label="Filter leave history">
            {filters.map((filter) => (
                <button
                    className={`cursor-pointer rounded-full border px-[11px] py-[6px] text-[11px] text-[#74799a] hover:border-[#a9a2ed] hover:text-[#4034b5] max-[641px]:px-3 max-[641px]:py-2 max-[641px]:text-[13px] ${activeFilter === filter ? "border-[#4537d0] bg-[#4537d0] text-white hover:text-white" : "border-[#dfe3f1] bg-white"}`}
                    type="button"
                    key={filter}
                    aria-pressed={activeFilter === filter}
                    onClick={() => onFilterChange(filter)}
                >
                    {filter}
                </button>
            ))}
        </div>
        <div className="max-h-93 w-full overflow-auto">
            <table className={tableClass}>
                <thead>
                    <tr>
                        <th className={`${headerClass} max-[641px]:w-[16%]`} scope="col">Type</th>
                        <th className={`${headerClass} max-[641px]:w-[24%]`} scope="col">From</th>
                        <th className={`${headerClass} max-[641px]:w-[24%]`} scope="col">To</th>
                        <th className={`${headerClass} max-[641px]:w-[10%] max-[641px]:text-center`} scope="col">Days</th>
                        <th className={`${headerClass} max-[641px]:hidden`} scope="col">Reason</th>
                        <th className={`${headerClass} max-[641px]:hidden`} scope="col">Status</th>
                        <th className={`${headerClass} max-[641px]:w-[26%]`} scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {leaveHistory.length > 0 ? (
                        leaveHistory.map((leave) => (
                            <LeaveRow
                                key={leave.id}
                                leave={leave}
                                onCancel={onCancel}
                                onReview={onReview}
                            />
                        ))
                    ) : (
                        <tr>
                            <td className={`${mobileCell} h-[88px] text-center text-[#74799a] max-[641px]:h-[88px]`} colSpan={7}>No leaves found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    </section>
)

export default LeaveTable

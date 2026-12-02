import { selectLeaveBalance, selectTotalTakenDays } from "../features/leaves/leaveSelectors"
import { useAppSelector } from "../store/hooks"
import type { LeaveTypeId } from "../types/leave";

const progressColors: Record<LeaveTypeId | "orange", string> = {
    casual: "bg-[#4939d2]",
    sick: "bg-[#0a9bb5]",
    earned: "bg-[#168a46]",
    orange: "bg-[#bf5200]",
}

const BalanceCard = () => {
    const balances = useAppSelector(selectLeaveBalance);
    const leaveTypes = useAppSelector((state) => state.leaves.leaveTypes);
    const totalTakenDays = useAppSelector(selectTotalTakenDays);

    return (
        <>
            <section className="mb-[19px] max-[641px]:mb-[26px]">
                <h1 className="mb-1 text-[20px] leading-[1.25] max-[641px]:mb-[7px] max-[641px]:text-[27px]">My leaves</h1>
                <p className="text-[13px] text-[#74799a] max-[641px]:text-[16px]">Year 2026 · Leave balance and history</p>
            </section>

            <section className="grid grid-cols-2 gap-[14px] min-[641px]:grid-cols-4 min-[641px]:gap-4" aria-label="Leave balances">
                {leaveTypes.map((leaveType) => {
                    const balance = balances[leaveType.id];
                    const progress = balance.total === 0 ? 0 : Math.max(0, Math.min(100, (balance.left / balance.total) * 100))

                    return (
                        <article
                            className="flex min-h-[127px] flex-col items-start rounded-xl border border-[#dfe3f1] bg-white px-[19px] pt-[18px] pb-4 max-[641px]:min-h-[180px] max-[641px]:rounded-[18px] max-[641px]:px-[22px] max-[641px]:pt-6 max-[641px]:pb-5 max-[391px]:min-h-[160px] max-[391px]:p-[18px]" key={leaveType.id}>
                            <p className="text-[12px] text-[#74799a] max-[641px]:text-[15px] max-[391px]:text-[13px]">{leaveType.name} Leave</p>
                            <strong className="mt-[5px] mb-[3px] text-[28px] leading-none text-[#201d51] max-[641px]:mt-[9px] max-[641px]:mb-[10px] max-[641px]:text-[40px] max-[391px]:text-[34px]">{balance.left}</strong>
                            <p className="text-[12px] text-[#74799a] max-[641px]:text-[15px] max-[391px]:text-[13px]">left of {balance.total}</p>
                            <div className="mt-auto h-[6px] w-full overflow-hidden rounded-[99px] bg-[#eef0f8] max-[641px]:h-2" aria-hidden="true">
                                <span className={`block h-full rounded-[inherit] ${progressColors[leaveType.id] || ""}`} style={{ width: `${progress}%` }} />
                            </div>
                        </article>
                    )
                })}
                <article
                    className="flex min-h-[127px] flex-col items-start rounded-xl border border-[#dfe3f1] bg-white px-[19px] pt-[18px] pb-4 max-[641px]:min-h-[180px] max-[641px]:rounded-[18px] max-[641px]:px-[22px] max-[641px]:pt-6 max-[641px]:pb-5 max-[391px]:min-h-[160px] max-[391px]:p-[18px]">
                    <p className="text-[12px] text-[#74799a] max-[641px]:text-[15px] max-[391px]:text-[13px]">Taken this Year</p>
                    <strong className="mt-[5px] mb-[3px] text-[28px] leading-none text-[#201d51] max-[641px]:mt-[9px] max-[641px]:mb-[10px] max-[641px]:text-[40px] max-[391px]:text-[34px]">{totalTakenDays}</strong>
                    <p className="text-[12px] text-[#74799a] max-[641px]:text-[15px] max-[391px]:text-[13px]">days Approved</p>
                    <div className="mt-auto h-[6px] w-full overflow-hidden rounded-[99px] bg-[#eef0f8] max-[641px]:h-2" aria-hidden="true">
                        <span className={`block h-full rounded-[inherit] ${progressColors.orange || ""}`} style={{ width: `${Math.min(100,(totalTakenDays/30)*100)}%` }} />
                    </div>
                </article>
            </section>
        </>
    )
}

export default BalanceCard
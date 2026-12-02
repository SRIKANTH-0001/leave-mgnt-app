import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { cancelLeave } from '../features/leaves/leavesSlice'
import StatusBadge from '../components/StatusBadge.tsx';


const LeaveDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch()
    const { items: leaves, status, error } = useAppSelector(state => state.leaves)
    const [cancelError, setCancelError] = useState("");
    const leave = leaves.find((item) => String(item.id) === String(id));

    const handleCancel = async () => {
        setCancelError("");
        try {
            if (!leave) return;
            await dispatch(cancelLeave(leave.id)).unwrap();
            navigate("/history");
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            setCancelError(`Could not cancel the leave: ${message}`);
        }
    };


    if (status === "idle" || status === "loading") return <p>Loading leave...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!leave) return <p>Leave with given id is not found</p>;

    return (
        <main className="mx-auto mt-7 mb-14 w-[calc(100%-64px)] max-w-[1080px] max-[641px]:mt-7 max-[641px]:w-[calc(100%-40px)] max-[391px]:w-[calc(100%-32px)]">
            <section className="mx-auto min-w-0 max-w-[760px] rounded-xl border border-[#dfe3f1] bg-white p-[22px] max-[641px]:rounded-[18px] max-[641px]:p-6 max-[391px]:p-[18px]">
                <header className="flex items-center justify-between gap-4 border-b border-[#dfe3f1] pb-5">
                    <div>
                        <p className="mb-[6px] text-[12px] leading-[normal] font-semibold text-[#74799a]">Leave request #{leave.id}</p>
                        <h1 className="text-[24px] leading-[normal] text-[#201d51] max-[641px]:text-[21px]">{leave.type} leave</h1>
                    </div>
                    <StatusBadge status={leave.status} />
                </header>
                <div className="mt-5 grid grid-cols-3 gap-[14px] max-[641px]:grid-cols-1 max-[641px]:gap-[10px]">
                    <div className="flex min-h-[88px] flex-col justify-center gap-2 rounded-[10px] border border-[#e8eaf3] bg-[#f8f9fd] p-4 max-[641px]:min-h-[72px]">
                        <span className="text-[12px] leading-[normal] text-[#74799a]">From</span>
                        <strong className="text-[15px] text-[#201d51]">{leave.from}</strong>
                    </div>
                    <div className="flex min-h-[88px] flex-col justify-center gap-2 rounded-[10px] border border-[#e8eaf3] bg-[#f8f9fd] p-4 max-[641px]:min-h-[72px]">
                        <span className="text-[12px] leading-[normal] text-[#74799a]">To</span>
                        <strong className="text-[15px] text-[#201d51]">{leave.to}</strong>
                    </div>
                    <div className="flex min-h-[88px] flex-col justify-center gap-2 rounded-[10px] border border-[#e8eaf3] bg-[#f8f9fd] p-4 max-[641px]:min-h-[72px]">
                        <span className="text-[12px] leading-[normal] text-[#74799a]">Number of days</span>
                        <strong className="text-[15px] text-[#201d51]">{leave.days}</strong>
                    </div>
                </div>
                <div className="mt-5 border-t border-[#edf0f7] pt-[18px]">
                    <h2 className="mb-2 text-[13px] font-semibold text-[#74799a]">Reason</h2>
                    <p className="[overflow-wrap:anywhere] leading-[1.6] text-[#201d51]">{leave.reason}</p>
                </div>
                {leave.status === "Pending" && (
                    <div className="mt-5 border-t border-[#edf0f7] pt-[18px]">
                        {cancelError && <p className="text-[12px] leading-[normal] text-[#b42318]" role="alert">{cancelError}</p>}
                        <button
                            className="mt-2 min-h-[38px] cursor-pointer rounded-md border border-[#f0caca] bg-white px-[14px] py-2 text-[12px] leading-[normal] font-semibold text-[#b42318] hover:bg-[#fff1f0] focus-visible:outline-2 focus-visible:outline-[#4034b5] focus-visible:outline-offset-2 max-[641px]:min-h-[44px]"
                            type="button"
                            onClick={handleCancel}
                        >
                            Cancel leave
                        </button>
                    </div>
                )}
            </section>
        </main>
    )
}

export default LeaveDetail
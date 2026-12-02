import BalanceCard from '../components/BalanceCard'
import StatusBadge from '../components/StatusBadge.tsx';
import { useAppSelector } from '../store/hooks';
import { selectRecentLeaves } from '../features/leaves/leaveSelectors'

const Home = () => {
    const recentLeaves = useAppSelector(selectRecentLeaves).slice(0, 4);
    return (
        <main className="mx-auto mt-7 mb-14 w-[calc(100%-64px)] max-w-[1080px] max-[641px]:mt-7 max-[641px]:w-[calc(100%-40px)] max-[391px]:w-[calc(100%-32px)]">
            <BalanceCard />
            <section className="mt-[23px] min-w-0 rounded-xl border border-[#dfe3f1] bg-white p-[22px] max-[641px]:mt-[22px] max-[641px]:rounded-[18px] max-[641px]:p-6 max-[391px]:p-[18px]">
                <h2 className="mb-[17px] text-[16px] leading-[normal] font-bold max-[641px]:mb-[25px] max-[641px]:text-[24px]">Recent leaves</h2>
                <div className="max-h-screen w-full overflow-auto">
                    <table className="w-full border-collapse text-left text-[12px] leading-[normal] text-[#201d51] max-[641px]:min-w-[650px] max-[641px]:table-fixed max-[641px]:text-[15px]">
                        <thead>
                            <tr>
                                <th className="sticky top-0 z-[1] whitespace-nowrap border-b border-[#dfe3f1] bg-white px-2 pt-[9px] pb-[11px] text-left text-[10px] font-semibold text-[#74799a] max-[641px]:h-[50px] max-[641px]:w-[16%] max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[13px]">Type</th>
                                <th className="sticky top-0 z-[1] whitespace-nowrap border-b border-[#dfe3f1] bg-white px-2 pt-[9px] pb-[11px] text-left text-[10px] font-semibold text-[#74799a] max-[641px]:h-[50px] max-[641px]:w-[24%] max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[13px]">From</th>
                                <th className="sticky top-0 z-[1] whitespace-nowrap border-b border-[#dfe3f1] bg-white px-2 pt-[9px] pb-[11px] text-left text-[10px] font-semibold text-[#74799a] max-[641px]:h-[50px] max-[641px]:w-[24%] max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[13px]">To</th>
                                <th className="sticky top-0 z-[1] whitespace-nowrap border-b border-[#dfe3f1] bg-white px-2 pt-[9px] pb-[11px] text-left text-[10px] font-semibold text-[#74799a] max-[641px]:h-[50px] max-[641px]:w-[10%] max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-center max-[641px]:text-[13px]">Days</th>
                                <th className="sticky top-0 z-[1] whitespace-nowrap border-b border-[#dfe3f1] bg-white px-2 pt-[9px] pb-[11px] text-left text-[10px] font-semibold text-[#74799a] max-[641px]:h-[50px] max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[13px]">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentLeaves.map((recentLeave) => (
                                <tr key={recentLeave.id}>
                                    <td className="h-[43px] whitespace-nowrap border-b border-[#edf0f7] p-2 max-[641px]:h-16 max-[641px]:overflow-hidden max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[14px] max-[641px]:text-ellipsis max-[391px]:text-[12px]">{recentLeave.type}</td>
                                    <td className="h-[43px] whitespace-nowrap border-b border-[#edf0f7] p-2 max-[641px]:h-16 max-[641px]:overflow-hidden max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[14px] max-[641px]:text-ellipsis max-[391px]:text-[12px]">{recentLeave.from}</td>
                                    <td className="h-[43px] whitespace-nowrap border-b border-[#edf0f7] p-2 max-[641px]:h-16 max-[641px]:overflow-hidden max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[14px] max-[641px]:text-ellipsis max-[391px]:text-[12px]">{recentLeave.to}</td>
                                    <td className="h-[43px] whitespace-nowrap border-b border-[#edf0f7] p-2 text-center max-[641px]:h-16 max-[641px]:w-[10%] max-[641px]:overflow-hidden max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[14px] max-[641px]:text-ellipsis max-[391px]:text-[12px]">{recentLeave.days}</td>
                                    <td className="h-[43px] whitespace-nowrap border-b border-[#edf0f7] p-2 max-[641px]:h-16 max-[641px]:overflow-hidden max-[641px]:px-[5px] max-[641px]:py-2 max-[641px]:text-[14px] max-[641px]:text-ellipsis max-[391px]:text-[12px]"><StatusBadge status={recentLeave.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </main>
    )
}

export default Home
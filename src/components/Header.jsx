import { NavLink } from "react-router-dom"

const Header = () => {
    return (
        <header className="flex h-[68px] items-center justify-between border-b border-[#e3e5f0] bg-white px-[max(32px,calc((100%_-_1136px)/2))] max-[641px]:h-16 max-[641px]:px-5">
            <NavLink className="flex items-center gap-[10px] text-[#201d51] no-underline" to="/" end>
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#4838d1] text-[19px] font-bold text-white max-[641px]:h-11 max-[641px]:w-11 max-[641px]:rounded-xl max-[641px]:text-[23px]" aria-hidden="true">L</span>
                <span className="text-[18px] font-bold tracking-[-0.4px] max-[641px]:text-[21px]">LeaveDesk</span>
            </NavLink>
            <nav className="flex items-center gap-6">
                <NavLink
                    to="/apply"
                    className={({ isActive }) => `text-[14px] leading-[normal] font-semibold no-underline ${isActive ? "text-[#4838d1]" : "text-[#201d51]"}`}
                >
                    Apply
                </NavLink>
                <NavLink
                    to="/history"
                    className={({ isActive }) => `text-[14px] leading-[normal] font-semibold no-underline ${isActive ? "text-[#4838d1]" : "text-[#201d51]"}`}
                >
                    History
                </NavLink>
            </nav>
            <div className="flex items-center gap-[18px]">
                <div className="flex flex-col items-end gap-0.5 max-[641px]:hidden">
                    <span className="text-[13px] font-semibold">SRIKANTH K</span>
                    <span className="text-[13px] text-[#767b9b]">Software Trainee</span>
                </div>
                <div className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#cbd4ff] text-[12px] font-bold text-[#4034b5] max-[641px]:h-11 max-[641px]:w-11 max-[641px]:text-[15px]" aria-label="Srikanth K">SK</div>
            </div>
        </header>
    )
}

export default Header
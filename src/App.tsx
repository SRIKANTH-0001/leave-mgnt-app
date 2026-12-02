import { useEffect } from "react"
import Header from "./components/Header"
import { Routes, Route } from "react-router-dom"
import { fetchLeaves, fetchLeaveTypes } from "./features/leaves/leavesSlice"
import Home from "./pages/Home.tsx";
import History from "./pages/History.tsx";
import Apply from "./pages/Apply";
import LeaveDetail from "./pages/LeaveDetail.tsx";
import NotFound from "./pages/NotFound.tsx";
import { useAppDispatch, useAppSelector } from "./store/hooks"

function App() {
  const dispatch = useAppDispatch()
  const { status, error, leaveTypesStatus, leaveTypesError } = useAppSelector(
    (state) => state.leaves
  )

  useEffect(() => {
    dispatch(fetchLeaves())
    dispatch(fetchLeaveTypes())
  }, [dispatch])

  const isLoading = [status, leaveTypesStatus].some(
    (requestStatus) => requestStatus === "idle" || requestStatus === "loading"
  )
  const loadError = error ?? leaveTypesError

  if (isLoading) {
    return (
      <>
        <Header />
        <main className="mx-auto mt-7 mb-14 w-[calc(100%-64px)] max-w-[1080px] max-[641px]:mt-7 max-[641px]:w-[calc(100%-40px)] max-[391px]:w-[calc(100%-32px)]">Loading...</main>
      </>
    );
  } else if (loadError) {
    return (
      <>
        <Header />
        <main className="mx-auto mt-7 mb-14 w-[calc(100%-64px)] max-w-[1080px] max-[641px]:mt-7 max-[641px]:w-[calc(100%-40px)] max-[391px]:w-[calc(100%-32px)]">Error: {loadError}</main>
      </>
    );
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/history" element={<History />} />
        <Route path="/leave/:id" element={<LeaveDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App

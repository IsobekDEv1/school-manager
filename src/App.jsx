import { Navigate, Route, Routes } from "react-router-dom"
import MainLayout from "./layout/MainLayout"
import Dashboard from "./pages/Dashboard"
import NotItem from "./components/ui/notification/NotItem"
import Teachers from "./components/user/Teachers"
import Students from "./components/user/Students"

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<MainLayout/>}>
        {/* "/" ochilganda dashboard ga o‘tadi */}
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="teachers" element={<Teachers/>}/>
        <Route path="students" element={<Students/>}/>
        <Route path="notification/:id" element={<NotItem/>}/>
      </Route>
      </Routes>
    </>
  )
}

export default App
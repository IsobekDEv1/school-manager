import { Outlet } from "react-router-dom"
import Header from "../components/ui/Header"
import SideBar from "../components/ui/SideBar"
import { useState } from "react";

const MainLayout = () => {
  const [open, setOpen] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  return (
    <div className='w-full max-w-370  min-h-screen flex'>
    <SideBar open={open} setOpen={setOpen}/>
       <div className="flex-1 pt-5 lg:px-5">
        <Header open={open} setOpen={setOpen} openNotification={openNotification} setOpenNotification={setOpenNotification}/>
       <main className="grow px-5">
           <Outlet/>
       </main>
       </div>
    </div>
  )
}

export default MainLayout
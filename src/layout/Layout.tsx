import {
  Sun,
  AlignJustifyIcon,
  FileText,
  LayoutDashboard,
  Moon,
  Users,
  SunIcon,
  LogOut,
} from "lucide-react";
import React, {  useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import  { useAuth } from "../context/AuthContext";
import useSyncData from "../hooks/useSyncData";
import useStatCount from "../hooks/useStatCount";
export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const {theme, setTheme, setSyncLoading} = useTheme()
  const {authLoading, user, logOut} = useAuth()
  const {handleAllSync} = useSyncData()
  const {todayCount, taskDeadlineCount} = useStatCount()
  
  
  const navigate = useNavigate()

  const leadsFlagPlusTaskDeadline = todayCount + taskDeadlineCount
  useEffect(() => {
    if (!user && authLoading) {
      navigate("/login")
     
    }
  }, [user])

useEffect(() => {
if (!navigator.onLine) {

  setSyncLoading(false)
}
}, [])
  useEffect(() => {
   if (!user) return




   handleAllSync()
    
     window.addEventListener("online", handleAllSync)

    // Clean up event listeners when the components unmounts
    return () => window.removeEventListener("online", handleAllSync);


  }, [user])
  if (authLoading) {
  return <div className={`text-3xl ${theme} font-bold text-center h-screen flex justify-center items-center dark:bg-slate-950  dark:text-slate-100 text-slate-950  bg-slate-100`}><div className={`h-20 w-20 animate-spin rounded-full border-8    border-t-transparent`}></div>
</div>
  }

  if (!user) {
  return null
  
  }
  return (
    <>
    <div
      className={`bg-slate-100 dark:bg-slate-950 ${theme} flex text-slate-950 dark:text-slate-100 min-h-screen`}
    >
      
      {isOpenMobile && (
        <div
          onClick={() => {
            setIsOpenMobile(false);
          }}
          className={` z-70 md:hidden inset-0 bg-black/50 fixed`}
        ></div>
      )}
      <div
        className={`dark:bg-slate-900 bg-slate-50 z-50 relative transition-all hidden md:block  ${sidebarOpen ? "md:w-xs" : "w-0"} border-r border-blue-500 overflow-y-auto h-screen`}
      >
        <Link to="/mydash" className={`${sidebarOpen ? "block" : "hidden"}`}>
          <h1 className="text-3xl">
            <div className="flex dark:bg-slate-950 bg-slate-100 border border-blue-500 m-8 p-3 rounded-lg justify-center gap-2 items-center">
              <LayoutDashboard size={26} />
              <div>
                <span className="text-blue-500 font-bold">BTech</span> Dash
              </div>
            </div>
          </h1>
        </Link>
        <div>
          <Link
            className="flex relative dark:bg-slate-950 bg-slate-100 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/mydash"
          >
            <LayoutDashboard size={18} />
            <span>My Dashboard</span>
           { leadsFlagPlusTaskDeadline !== 0 && <div className="h-6 w-6 animate-pulse bg-red-600 rounded-full absolute -translate-y-1/2  top-1 flex justify-center items-center font-bold  text-sm -right-1"><p >{leadsFlagPlusTaskDeadline}</p></div>}
          </Link>
          <Link
            className="flex relative dark:bg-slate-950 bg-slate-100 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/today"
          >
            <Sun size={18} />
            <span>Today</span>
            {todayCount !== 0 && <div className="h-6 w-6 bg-red-600 rounded-full animate-pulse absolute -translate-y-1/2  top-1 -right-1 flex justify-center items-center text-sm font-bold"><p>{todayCount}</p></div>}
          </Link>
          <Link
            className="flex dark:bg-slate-950 bg-slate-100 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/leads"
          >
            <Users size={18} />
            <span>Leads</span>
          </Link>
          <Link
            className="flex dark:bg-slate-950 bg-slate-100 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/myscripts"
          >
            <FileText size={18} />
            <span>My Scripts</span>
          </Link>
        </div>


        <div className="flex absolute bottom-20 w-full justify-center">
         <div className="w-xxs flex items-center gap-10 justify-between dark:bg-slate-950 bg-slate-200 text-slate-100 p-3 rounded-lg">
            <div className="h-10 w-10 bg-slate-600 rounded-full items-center flex justify-center font-bold text-lg"><div>{user?.email?.[0]?.toUpperCase() ?? "U"}</div></div>
            <div><button onClick={logOut} className="text-slate-950 dark:text-slate-100 items-center gap-1 hover:scale-95 hover:text-slate-600 transition-all flex rounded-lg p-1 cursor-pointer text-lg"><LogOut/><span>Logout</span></button></div>
         </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`dark:bg-slate-900 bg-slate-50 z-80 transition-all fixed md:hidden  ${isOpenMobile ? "w-xs" : "w-0"} border-r border-blue-500 overflow-y-auto h-screen`}
      >
        <Link to="/mydash" onClick={() => setIsOpenMobile(false)}>
          <h1 className="text-3xl">
            <div className="flex dark:bg-slate-950 bg-slate-100 border border-blue-500 m-8 p-3 rounded-lg justify-center gap-2 items-center">
              <LayoutDashboard size={26} />
              <div>
                <span className="text-blue-500 font-bold">BTech</span> Dash
              </div>
            </div>
          </h1>
        </Link>
        <div>
          <Link
            onClick={() => setIsOpenMobile(false)}
            className="flex bg-slate-100 dark:bg-slate-950 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/mydash"
          >
            <LayoutDashboard size={18} />
            <span>My Dashboard</span>
          </Link>
          <Link
            onClick={() => setIsOpenMobile(false)}
            className="flex bg-slate-100 dark:bg-slate-950 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/today"
          >
            <Sun size={18} />
            <span>Today</span>
          </Link>
          <Link
            onClick={() => setIsOpenMobile(false)}
            className="flex bg-slate-100 dark:bg-slate-950 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/leads"
          >
            <Users size={18} />
            <span>Leads</span>
          </Link>
          <Link
            onClick={() => setIsOpenMobile(false)}
            className="flex bg-slate-100 dark:bg-slate-950 m-5 px-3 py-2 shadow-md shadow-slate-800 rounded-lg gap-2 text-lg items-center"
            to="/myscripts"
          >
            <FileText size={18} />
            <span>My Scripts</span>
          </Link>
        </div>

        <div className="flex absolute bottom-20 w-full justify-center">
         <div className="w-xxs flex items-center gap-10 justify-between dark:bg-slate-950 bg-slate-200 text-slate-100 p-3 rounded-lg">
            <div className="h-10 w-10 bg-slate-600 rounded-full items-center flex justify-center font-bold text-lg"><div>{user!.email![0].toUpperCase()}</div></div>
            <div><button onClick={logOut} className="text-slate-950 dark:text-slate-100 items-center gap-1 hover:scale-95 hover:text-slate-600 transition-all flex rounded-lg p-1 cursor-pointer text-lg"><LogOut/><span>Logout</span></button></div>
         </div>
        </div>
      </div>

      <div className="overflow-y-auto h-screen flex-1 flex-col">
        <div className="sticky z-50 bg-slate-50   dark:bg-slate-900 top-0 flex items-center p-5 justify-between "> 
          <div>
            <button
              onClick={() => {
                setSidebarOpen(!sidebarOpen);
              }}
              className="cursor-pointer hidden md:block border border-slate-700 p-2 rounded-lg"
            >
              <AlignJustifyIcon size={25} />
            </button>

            <button
              onClick={() => {
                setIsOpenMobile(!isOpenMobile);
              }}
              className="cursor-pointer block md:hidden border border-slate-700 p-2 rounded-lg"
            >
              <AlignJustifyIcon size={25} />
            </button>
          </div>{" "}
          <div>
            <button
              onClick={() => {
                setTheme(theme === "light" ? "dark" : "light");
              }}
              className="cursor-pointer border border-slate-700 p-2 rounded-lg"
            >
              {theme === "light" ? <SunIcon size={25} /> : <Moon size={25} />}
            </button>
          </div>
        </div>
        <main className="p-5">{children}</main>
      </div>
    </div>

    </>
  );
}

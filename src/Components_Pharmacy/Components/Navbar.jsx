import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaMoon } from "react-icons/fa6";
import { CiLight } from "react-icons/ci";
import { IoNotificationsOutline } from "react-icons/io5";
import { HiOutlineMenuAlt3 } from "react-icons/hi"; 
import { UserContextMain } from "../../ChooseUserPage/UserContext";

export default function Navbar() {
  const { mode, changeMode, userInfo } = useContext(UserContextMain);
  const [open, setOpen] = useState(false);

  // Helper function for NavLink styles to keep JSX clean
  const navLinkStyle = ({ isActive }) => 
    isActive 
      ? "text-[#1B63F3] font-bold text-sm transition-colors" 
      : "text-slate-500 dark:text-slate-400 hover:text-[#1B63F3] transition-colors font-medium text-sm";

  const navClasses = mode === "light"
    ? "bg-white text-slate-800 border-b border-slate-100"
    : "bg-[#1C2128] text-slate-100 border-b border-slate-800";

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${navClasses}`}>
        <div className="container mx-auto px-6 py-2.5 flex items-center justify-between">
          
          {/* Logo Section */}
          <Link to="/pharmacy" className="flex items-center gap-2.5 group">
            <div className="bg-blue-600 dark:bg-blue-500 p-1.5 rounded-xl shadow-lg shadow-blue-200 dark:shadow-none transform group-hover:rotate-12 transition-all duration-300">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 20">
                <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm3 8h-2v2h-2v-2H9V8h2V6h2v2h2v2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              Med<span className="text-blue-600 dark:text-blue-400">Link</span>
            </h1>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink to="/pharmacy" end className={navLinkStyle}>Home</NavLink>
            <NavLink to="/pharmacy/inventory-management" className={navLinkStyle}>Inventory</NavLink>
            <NavLink to="/pharmacy/orders" className={navLinkStyle}>Orders</NavLink>
            <NavLink to="/pharmacy/contact-us" className={navLinkStyle}>Contact</NavLink>
          </nav>

          {/* Right Controls Area */}
          <div className="flex items-center gap-1 sm:gap-2">
            
            {/* Theme Toggle */}
            <button 
              onClick={changeMode} 
              aria-label="Toggle Theme"
              className="p-2 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {mode === "light" ? (
                <FaMoon className="text-slate-400 text-lg" />
              ) : (
                <CiLight className="text-yellow-400 text-xl" />
              )}
            </button>

            {/* Notifications with Badge */}
            <NavLink to="/pharmacy/notification" className="relative p-2 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <IoNotificationsOutline className="text-xl text-slate-400" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#FF4D4D] border-2 border-white dark:border-[#1C2128] rounded-full"></span>
            </NavLink>

            {/* Vertical Separator */}
            <div className="w-[1px] h-6 bg-slate-100 dark:bg-slate-800 mx-2 hidden sm:block"></div>

            {/* Profile Section */}
            <Link 
              to='/pharmacy/profile'
              className="flex items-center gap-2 group p-1 pr-3 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-300"
            >
              <div className="relative">
                {userInfo?.ProfileImagePath ? (
                  <img src={userInfo.ProfileImagePath} className="w-8 h-8 rounded-full object-cover ring-2 ring-transparent group-hover:ring-blue-500 transition-all" alt="Profile" />
                ) : (
                  <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-blue-400 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                    {userInfo?.Name?.charAt(0).toUpperCase() || "?"}
                  </div>
                )}
              </div>
              <p className="hidden sm:block text-xs font-semibold text-gray-700 dark:text-gray-200">
                {userInfo?.Name?.split(' ')[0]}
              </p>
            </Link>

            {/* Mobile Menu Icon */}
            <button 
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-slate-500 hover:text-blue-600 transition-colors"
            >
              <HiOutlineMenuAlt3 className="text-2xl" />
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 border-t dark:border-slate-800 ${open ? "max-h-64 opacity-100" : "max-h-0 opacity-0 pointer-events-none"} ${navClasses}`}>
          <nav className="flex flex-col p-4 gap-3">
            {["Home", "Inventory", "Orders", "Contact"].map((item) => (
              <NavLink 
                key={item}
                to={item === "Home" ? "/pharmacy" : `/pharmacy/${item.toLowerCase().replace(' ', '-')}`} 
                onClick={() => setOpen(false)} 
                className={navLinkStyle}
              >
                {item}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Spacer to prevent content from going under the fixed header */}
      <div className="h-14"></div>
    </>
  );
}
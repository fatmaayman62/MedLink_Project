import { useContext, useState, useEffect, useCallback } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { IoIosNotificationsOutline, IoMdClose, IoMdQrScanner } from "react-icons/io";
import { IoCartOutline, IoMoonOutline } from "react-icons/io5";
import { GoSun } from "react-icons/go";
import { CiLogin } from "react-icons/ci";

// Contexts
import { CounterShoppingList } from "../Context/CounterShoppingListProvider";
import { UserContextMain } from "../../ChooseUserPage/UserContext";

function Navbar({ mode, changeMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { counter } = useContext(CounterShoppingList);
  const { userInfo } = useContext(UserContextMain);

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isThemeAnimating, setIsThemeAnimating] = useState(false);

  useEffect(() => {
    setIsProfileOpen(false);
  }, [location]);

  const logOut = useCallback(() => {
    localStorage.clear();
    navigate('/');
  }, [navigate]);

  const handleThemeChange = (newMode) => {
    setIsThemeAnimating(true);
    changeMode(newMode);
    setTimeout(() => setIsThemeAnimating(false), 300);
  };

  return (
    <>
      <nav className="bg-white/80 dark:bg-[#1D293D]/90 backdrop-blur-md py-2.5 px-4 md:px-8 border-b border-gray-100 dark:border-gray-800 fixed top-0 inset-x-0 z-50 transition-all duration-300">
        <div className="container mx-auto flex items-center justify-between">
          
          {/* Logo Section */}
          <Link to="/user" className="flex items-center gap-2.5 group">
            <div className="bg-blue-600 dark:bg-blue-500 p-1.5 rounded-xl shadow-lg shadow-blue-200 dark:shadow-none transform group-hover:rotate-12 transition-all duration-300">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 20">
                <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm3 8h-2v2h-2v-2H9V8h2V6h2v2h2v2z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              Med<span className="text-blue-600 dark:text-blue-400">Link</span>
            </h1>
          </Link>

          {/* Desktop Actions */}
          <div className="flex items-center gap-1 md:gap-3">
            <button
              onClick={() => handleThemeChange(mode === "light" ? "dark" : "light")}
              className={`p-2 rounded-full transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800 ${
                mode === "light" ? "text-gray-500" : "text-yellow-400"
              } ${isThemeAnimating ? "rotate-90 scale-75" : "rotate-0 scale-100"}`}
            >
              {mode === "light" ? <IoMoonOutline size={20} /> : <GoSun size={20} />}
            </button>

            <NavLink 
              to="/user/notification" 
              className={({isActive}) => `p-2 rounded-full relative transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800 ${isActive ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' : 'text-gray-500 dark:text-gray-400'}`}
            >
              <IoIosNotificationsOutline size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-[#1D293D]"></span>
            </NavLink>

            <NavLink 
              to="/user/cart" 
              className={({isActive}) => `p-2 rounded-full relative transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800 ${isActive ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20' : 'text-gray-500 dark:text-gray-400'}`}
            >
              <IoCartOutline size={22} />
              {counter > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-blue-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full ring-2 ring-white dark:ring-[#1D293D]">
                  {counter}
                </span>
              )}
            </NavLink>

            <div className="w-[1px] h-6 bg-gray-200 dark:bg-gray-700 mx-1 hidden sm:block"></div>
            
            <button
              onClick={() => setIsProfileOpen(true)}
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
              <p className="hidden sm:block text-xs font-semibold text-gray-700 dark:text-gray-200">{userInfo?.Name?.split(' ')[0]}</p>
            </button>
          </div>
        </div>
      </nav>

      {/* Profile Sidebar */}
      {isProfileOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" onClick={() => setIsProfileOpen(false)} />
      )}

      <aside className={`fixed top-0 right-0 h-full w-[300px] bg-white dark:bg-[#1D293D] z-[70] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isProfileOpen ? "translate-x-0" : "translate-x-full"}`}>
        {/* Style tag to hide scrollbar for this specific aside */}
        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>

        <div className="p-6 h-full flex flex-col no-scrollbar overflow-y-auto">
          <button onClick={() => setIsProfileOpen(false)} className="self-end p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all">
            <IoMdClose size={22} />
          </button>

          {/* User Profile Header */}
          <div className="mt-4 mb-6 bg-gray-50 dark:bg-gray-800/40 p-5 rounded-3xl text-center">
            <div className="relative inline-block mb-3">
              {userInfo?.ProfileImagePath ? (
                <img src={userInfo.ProfileImagePath} className="w-16 h-16 rounded-2xl mx-auto object-cover border-4 border-white dark:border-gray-700 shadow-xl" alt="Avatar" />
              ) : (
                <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl mx-auto flex items-center justify-center text-2xl font-bold shadow-xl">
                  {userInfo?.Name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <h2 className="font-bold text-gray-900 dark:text-white text-base leading-tight">{userInfo?.Name}</h2>
            <Link to="/user/profile" className="mt-2 block text-[10px] font-black tracking-widest text-blue-600 dark:text-blue-400 hover:underline uppercase">View Account</Link>
          </div>

          {/* Links - Content can overflow but scrollbar is hidden */}
          <nav className="space-y-1 flex-grow">
            <SidebarItem to="/user/My_medicine" icon={<PillIcon />} label="Medicines" />
            <SidebarItem to="/user/disease" icon={<ShieldIcon />} label="Health Records" />
            <SidebarItem to="/user/order_history" icon={<HistoryIcon />} label="Orders" />
            <SidebarItem to="/user/prescription_scanner" icon={<IoMdQrScanner />} label="AI Scanner" />
            <SidebarItem to="/user/settings" icon={<SettingsIcon />} label="Preferences" />
            <SidebarItem to="/user/contact-us" icon={<HelpIcon />} label="Support" />
          </nav>

          <button onClick={logOut} className="mt-6 flex items-center justify-center gap-2 w-full py-4 text-gray-400 hover:text-red-500 font-bold transition-all border-t border-gray-100 dark:border-gray-800">
            <CiLogin size={20} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}

const SidebarItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) => `
      flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-300
      ${isActive 
        ? "bg-blue-600 text-white shadow-lg shadow-blue-100 dark:shadow-none" 
        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/60"}
    `}
  >
    <span className="text-lg">{icon}</span>
    <span className="text-sm font-bold">{label}</span>
  </NavLink>
);

// Minimal SVG Icons
const PillIcon = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>;
const ShieldIcon = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4z"/></svg>;
const HistoryIcon = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg>;
const SettingsIcon = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3"/></svg>;
const HelpIcon = () => <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></svg>;

export default Navbar;
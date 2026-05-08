import React, { useContext, useEffect, useState } from "react";
import { UserContextMain } from "../../ChooseUserPage/UserContext";
import { HiOutlineMoon, HiOutlineSun, HiOutlineBell, HiOutlineTrash, HiOutlineColorSwatch } from "react-icons/hi";

export default function SettingsPage() {
  const { mode, changeMode } = useContext(UserContextMain);
  
  // Keep local toggle state in sync with global context mode
  const [darkMode, setDarkMode] = useState(mode === "dark");
  const [notifications, setNotifications] = useState(true);

  // Sync state if mode changes from Navbar
  useEffect(() => {
    setDarkMode(mode === "dark");
  }, [mode]);

  const handleToggleTheme = () => {
    const newMode = mode === "light" ? "dark" : "light";
    changeMode(newMode);
    setDarkMode(newMode === "dark");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121b2c] transition-colors duration-300 pb-20">
      <div className="max-w-2xl mx-auto p-6 pt-28">
        
        <header className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
            Settings
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Manage your account preferences and application appearance.
          </p>
        </header>

        <div className="space-y-6">
          
          {/* Appearance Section */}
          <section className="bg-white dark:bg-[#1D293D] border border-gray-100 dark:border-gray-800 shadow-sm rounded-3xl p-6 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl">
                <HiOutlineColorSwatch size={20} />
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Appearance</h2>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50">
              <div className="flex items-center gap-4">
                <div className="text-gray-500">
                  {darkMode ? <HiOutlineMoon size={22} /> : <HiOutlineSun size={22} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Dark Mode</p>
                  <p className="text-xs text-gray-500">Switch between light and dark themes</p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={darkMode}
                  onChange={handleToggleTheme}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </section>

          {/* Notifications Section */}
          <section className="bg-white dark:bg-[#1D293D] border border-gray-100 dark:border-gray-800 shadow-sm rounded-3xl p-6 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl">
                <HiOutlineBell size={20} />
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Notifications</h2>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-transparent hover:border-blue-100 dark:hover:border-gray-700 transition-all">
              <div>
                <p className="text-sm font-bold text-gray-800 dark:text-gray-200">Push Notifications</p>
                <p className="text-xs text-gray-500">Receive alerts about your medicines</p>
              </div>
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
                className="w-5 h-5 rounded-md accent-blue-600 cursor-pointer"
              />
            </div>
          </section>

          {/* Account Section */}
          <section className="bg-white dark:bg-[#1D293D] border border-gray-100 dark:border-gray-800 shadow-sm rounded-3xl p-6 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl">
                <HiOutlineTrash size={20} />
              </div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Danger Zone</h2>
            </div>

            <div className="p-4 rounded-2xl border border-red-100 dark:border-red-900/30 bg-red-50/30 dark:bg-red-900/10">
              <p className="text-sm font-semibold text-red-600 dark:text-red-400 mb-1">Delete Account</p>
              <p className="text-xs text-red-500/70 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
              <button className="w-full sm:w-auto text-sm font-bold bg-red-600 text-white px-6 py-2.5 rounded-xl hover:bg-red-700 hover:shadow-lg hover:shadow-red-200 dark:hover:shadow-none transition-all">
                Delete My Account
              </button>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
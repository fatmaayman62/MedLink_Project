import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { UserContextMain } from "./UserContext";
import { HiOutlineUser, HiOutlineBeaker, HiOutlineShieldCheck, HiOutlineArrowRight, HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";

export default function ChooseUserPage() {
  const { mode, changeMode } = useContext(UserContextMain);
  const isLight = mode === "light";

  return (
    <div className={`min-h-screen transition-colors duration-700 ${isLight ? 'bg-[#F4F7FE]' : 'bg-[#0b1437]'} font-sans flex flex-col items-center justify-center py-6 relative overflow-hidden`}>
      
      {/* Background Decorative Element */}
      <div className={`absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none ${isLight ? 'bg-[radial-gradient(circle_at_50%_50%,_#E2E8F0_1px,_transparent_1px)]' : 'bg-[radial-gradient(circle_at_50%_50%,_#1E293B_1px,_transparent_1px)]'} [background-size:40px_40px] shadow-inner`}></div>

      {/* ===== Dark/Light Mode Toggle ===== */}
      <div className="absolute  top-8 right-8 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => changeMode(isLight ? "dark" : "light")}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-xl ${
            isLight 
            ? 'bg-white text-[#1B63F3] shadow-blue-200/50' 
            : 'bg-[#111c44] text-yellow-400 shadow-black/20 border border-white/10'
          }`}
        >
          {isLight ? <HiOutlineMoon size={24} /> : <HiOutlineSun size={24} />}
        </motion.button>
      </div>

      {/* 1. Branding & System Status Header */}
      <header className="mb-12 w-full container flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="relative z-10">
          {/* Project Name */}
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 bg-[#1B63F3] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <span className="text-white font-black text-xl italic">M</span>
            </div>
            <h1 className={`text-3xl font-black tracking-tighter ${isLight ? 'text-[#1B254B]' : 'text-white'}`}>
              Med<span className="text-[#1B63F3]">Link</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${isLight ? 'text-[#A3AED0]' : 'text-slate-500'}`}>
              System Online / v4.0.2
            </span>
          </div>
          <h2 className={`text-5xl font-black tracking-tight ${isLight ? 'text-[#1B254B]' : 'text-white'}`}>
            Gateway <span className="text-[#1B63F3]">Selection</span>
          </h2>
        </div>
        
        <div className={`text-left md:text-right text-[10px] font-bold uppercase tracking-widest ${isLight ? 'text-[#707EAE]' : 'text-slate-500'} leading-relaxed`}>
          Enterprise Health Interface <br /> 
          <span className="text-[#1B63F3]">Secure Biometric Encryption</span>
        </div>
      </header>

      {/* 2. The Bento Grid Choice Area */}
      <div className="grid grid-cols-1 container md:grid-cols-12 gap-6 w-full relative z-10">
        
        {/* Patient Selection */}
        <Link 
          to="/register" 
          onClick={() => localStorage.setItem("userConfigeration", "/user")}
          className="md:col-span-7 group"
        >
          <motion.div 
            whileHover={{ y: -5 }}
            className={`h-[320px] relative p-10 rounded-[40px] overflow-hidden transition-all border border-transparent hover:border-[#1B63F3]/30 ${
              isLight ? 'bg-white shadow-[0_20px_50px_rgba(112,144,176,0.1)]' : 'bg-[#111c44]'
            }`}
          >
            <div className="absolute -right-10 -bottom-10 opacity-[0.03] dark:opacity-[0.05] group-hover:scale-110 transition-transform duration-700 pointer-events-none">
               <HiOutlineUser size={300} />
            </div>

            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-14 h-14 rounded-2xl bg-[#F4F7FE] dark:bg-[#1b254b] flex items-center justify-center shadow-inner">
                <HiOutlineUser className="text-[#1B63F3] text-2xl" />
              </div>
              <div>
                <h3 className={`text-4xl font-black mb-3 ${isLight ? 'text-[#1B254B]' : 'text-white'}`}>Patient</h3>
                <p className={`text-sm max-w-xs font-medium leading-relaxed ${isLight ? 'text-[#707EAE]' : 'text-slate-400'}`}>
                  Access your unified health records, digital prescriptions, and provider sync.
                </p>
              </div>
              <div className="flex items-center gap-3 text-[#1B63F3] font-black text-[11px] uppercase tracking-widest">
                Initialize Session <HiOutlineArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </motion.div>
        </Link>

        {/* Pharmacy Selection */}
        <Link 
          to="/register" 
          onClick={() => localStorage.setItem("userConfigeration", "/pharmacy")}
          className="md:col-span-5 group"
        >
          <motion.div 
            whileHover={{ y: -5 }}
            className={`h-[320px] relative p-10 rounded-[40px] overflow-hidden transition-all border border-transparent hover:border-[#1B63F3]/30 ${
              isLight ? 'bg-[#1B63F3] shadow-[0_20px_50px_rgba(27,99,243,0.2)]' : 'bg-[#111c44]'
            }`}
          >
            <div className="absolute -right-5 -top-5 opacity-10 group-hover:rotate-12 transition-transform duration-700 pointer-events-none">
               <HiOutlineBeaker size={200} className="text-white" />
            </div>

            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <HiOutlineBeaker className="text-white text-2xl" />
              </div>
              <div>
                <h3 className="text-3xl font-black mb-3 text-white">Pharmacy</h3>
                <p className="text-white/80 text-sm font-medium leading-relaxed">
                  Management console for inventory, analytics, and stock distribution.
                </p>
              </div>
              <div className="flex items-center gap-3 text-white font-black text-[11px] uppercase tracking-widest">
                Access Console <HiOutlineArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </motion.div>
        </Link>

        {/* Security Info Tile */}
        <div className={`md:col-span-12 flex flex-col md:flex-row items-center justify-between p-8 backdrop-blur-md rounded-[30px] border transition-all ${
          isLight ? 'bg-white/40 border-white/20' : 'bg-white/5 border-white/10'
        }`}>
            <div className="flex items-center gap-4 mb-4 md:mb-0">
               <HiOutlineShieldCheck className="text-[#1B63F3] text-2xl" />
               <p className={`text-xs font-bold ${isLight ? 'text-[#1B254B]' : 'text-white'}`}>
                  Multi-Factor Authentication & End-to-End Encryption Active
               </p>
            </div>
            <div className="flex gap-4">
               <div className="h-1.5 w-12 bg-[#1B63F3] rounded-full" />
               <div className={`h-1.5 w-12 rounded-full ${isLight ? 'bg-slate-200' : 'bg-slate-700'}`} />
               <div className={`h-1.5 w-12 rounded-full ${isLight ? 'bg-slate-200' : 'bg-slate-700'}`} />
            </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center relative z-10">
        <p className={`text-[10px] font-black uppercase tracking-[0.5em] ${isLight ? 'text-[#A3AED0]' : 'text-slate-600'}`}>
          MEDLINK HEALTHCARE SOLUTIONS — 2026
        </p>
      </footer>
    </div>
  );
}
import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { LoginedUser } from "../Components/AllAPIS";
import { Button } from "@heroui/react";
import { motion } from "framer-motion";
import { UserContextMain } from "./UserContext"; 
import { 
  HiOutlineEnvelope, 
  HiOutlineLockClosed,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineShieldCheck 
} from "react-icons/hi2";

// Zod schema for validation
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export default function Login() {
  const navigate = useNavigate();
  const { mode, changeMode } = useContext(UserContextMain); 
  const isLight = mode === "light";
  
  const [errorMessageUser, setErorrMessageUser] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: { email: "", password: "" },
  });

  async function LoginDataUser(userNavigate, values) {
    setLoading(true);
    setErorrMessageUser('');
    let response = await LoginedUser(userNavigate, values);
    
    if(response && response?.message === 'successful login'){
      localStorage.setItem('userAuth', JSON.stringify({
        token: response.token,
        role: response.user.role,
        id: response.user.id
      }));
      reset();
      navigate(userNavigate);
    } else {
      setErorrMessageUser("Email or password is incorrect");
    }
    setLoading(false);
  }

  const onSubmit = (data) => {
    let userNavigate = localStorage.getItem("userConfigeration");
    LoginDataUser(userNavigate, data);
  };

  return (
    <div className={`min-h-screen flex transition-colors duration-700 ${isLight ? 'bg-[#F4F7FE]' : 'bg-[#0b1437]'}`}>
      
      {/* ===== Left Side: Branding (Consistent with Register) ===== */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#1B63F3] items-center justify-center p-12">
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-black blur-3xl" />
        </div>
        
        <div className="relative z-10 text-white max-w-md">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-6xl font-black tracking-tighter mb-6">MedLink<span className="text-blue-200">.</span></h1>
            <p className="text-lg text-blue-100 leading-relaxed mb-8">
              Welcome back to your secure medical portal. Access your diagnostics, patient history, and clinical data in one unified dashboard.
            </p>
            <div className="flex gap-4 items-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <div className="w-12 h-12 rounded-full bg-blue-400/30 flex items-center justify-center shadow-lg">
                    <HiOutlineShieldCheck className="text-2xl text-white" />
                </div>
                <p className="text-sm font-medium">Session integrity is protected by end-to-end encryption.</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ===== Right Side: Login Form ===== */}
      <div className="w-full lg:w-1/2 flex flex-col relative overflow-y-auto">
        
        {/* Theme Toggle */}
        <div className="absolute top-6 right-6 z-50">
          <button 
            type="button"
            onClick={() => changeMode(isLight ? "dark" : "light")}
            className={`p-3 rounded-xl transition-all shadow-xl hover:scale-110 active:scale-95 ${isLight ? 'bg-white text-[#1B63F3]' : 'bg-[#111c44] text-yellow-400 border border-white/10'}`}
          >
            {isLight ? <HiOutlineMoon size={20} /> : <HiOutlineSun size={20} />}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center p-8 sm:p-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-[420px]"
          >
            <div className="mb-10 text-center lg:text-left">
              <h2 className={`text-4xl font-black mb-2 tracking-tight ${isLight ? 'text-[#1B254B]' : 'text-white'}`}>Sign In</h2>
              <p className={`${isLight ? 'text-slate-500' : 'text-slate-400'} font-medium`}>Enter your credentials to access MedLink</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {errorMessageUser && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-black text-center uppercase tracking-widest">
                  {errorMessageUser}
                </div>
              )}

              {/* Email Input */}
              <div className="flex flex-col gap-1.5">
                <label className={`text-[10px] font-black uppercase tracking-widest ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiOutlineEnvelope className={`${isLight ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  </div>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="john@medlink.com"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all outline-none text-sm
                      ${errors.email 
                        ? "border-red-500 bg-red-50/50" 
                        : isLight 
                          ? "border-slate-200 bg-white focus:border-[#1B63F3] focus:ring-4 focus:ring-blue-50" 
                          : "border-slate-700 bg-[#111c44] text-white focus:border-[#1B63F3] focus:ring-4 focus:ring-blue-900/20"
                      }`}
                  />
                </div>
                {errors.email && <span className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.email.message}</span>}
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                    <label className={`text-[10px] font-black uppercase tracking-widest ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    Secure Password
                    </label>
                    <a href="#" className="text-[10px] font-black text-[#1B63F3] hover:underline uppercase tracking-tighter">Forgot Password?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <HiOutlineLockClosed className={`${isLight ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  </div>
                  <input
                    type="password"
                    {...register("password")}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all outline-none text-sm
                      ${errors.password 
                        ? "border-red-500 bg-red-50/50" 
                        : isLight 
                          ? "border-slate-200 bg-white focus:border-[#1B63F3] focus:ring-4 focus:ring-blue-50" 
                          : "border-slate-700 bg-[#111c44] text-white focus:border-[#1B63F3] focus:ring-4 focus:ring-blue-900/20"
                      }`}
                  />
                </div>
                {errors.password && <span className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.password.message}</span>}
              </div>

              <Button
                isLoading={loading}
                type="submit"
                className="w-full h-12 mt-4 bg-[#1B63F3] text-white font-black uppercase tracking-widest rounded-xl shadow-[0_10px_20px_rgba(27,99,243,0.3)] hover:bg-[#1552cc] transition-all"
              >
                Access Account
              </Button>
            </form>

            <p className={`mt-8 text-center text-sm font-bold ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              Don't have an account? <Link to="/register" className="text-[#1B63F3] hover:underline ml-1 font-black">Register</Link>
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="p-8 text-center">
            <p className={`text-[10px] font-black uppercase tracking-[0.4em] opacity-40 ${isLight ? 'text-[#1B254B]' : 'text-white'}`}>
                MEDLINK HEALTHCARE SYSTEMS — 2026
            </p>
        </footer>
      </div>
    </div>
  );
}
import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { RegisterUser } from "../Components/AllAPIS";
import { Button } from "@heroui/react";
import { motion } from "framer-motion";
import { UserContextMain } from "./UserContext"; 
import { 
  HiOutlineUser, 
  HiOutlineEnvelope, 
  HiOutlinePhone, 
  HiOutlineMapPin, 
  HiOutlineLockClosed,
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineShieldCheck 
} from "react-icons/hi2";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits").regex(/^[0-9]+$/, "Phone must contain only numbers"),
  location: z.string().min(2, "Location is required"),
  password: z.string().min(6, "Password must be at least 6 characters").regex(/[A-Z]/, "Uppercase required").regex(/[0-9]/, "Number required"),
  confirmPassword: z.string().min(6, "Confirm password is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function Register() {
  const navigate = useNavigate();
  const { mode, changeMode } = useContext(UserContextMain); 
  const isLight = mode === "light";
  
  const [errorMessageUser, setErorrMessageUser] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });

  async function registerDataUser(userNavigate, values) {
    setLoading(true);
    setErorrMessageUser('');
    let response = await RegisterUser(userNavigate, values);
    if (response?.message === "User registered successfully") {
      reset();
      navigate("/login");
    } else {
      setErorrMessageUser("This account already exists");
    }
    setLoading(false);
  }

  const onSubmit = (data) => {
    let userNavigate = localStorage.getItem("userConfigeration");
    registerDataUser(userNavigate, data);
  };

  const FormInput = ({ label, name, type = "text", icon: Icon, placeholder }) => (
    <div className="flex flex-col gap-1.5 text-left">
      <label className={`text-[10px] font-black uppercase tracking-widest ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className={`${isLight ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
        </div>
        <input
          type={type}
          {...register(name)}
          placeholder={placeholder}
          className={`w-full pl-10 pr-4 py-2.5 rounded-xl border transition-all outline-none text-sm
            ${errors[name] 
              ? "border-red-500 bg-red-50/50" 
              : isLight 
                ? "border-slate-200 bg-white focus:border-[#1B63F3] focus:ring-4 focus:ring-blue-50" 
                : "border-slate-700 bg-[#111c44] text-white focus:border-[#1B63F3] focus:ring-4 focus:ring-blue-900/20"
            }`}
        />
      </div>
      {errors[name] && <span className="text-red-500 text-[10px] font-bold mt-1 uppercase tracking-tighter">{errors[name].message}</span>}
    </div>
  );

  return (
    <div className={`min-h-screen flex transition-colors duration-700 ${isLight ? 'bg-[#F4F7FE]' : 'bg-[#0b1437]'}`}>
      
      {/* Branding Section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#1B63F3] items-center justify-center p-12">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-black blur-3xl" />
        </div>
        
        <div className="relative z-10 text-white max-w-md">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-6xl font-black tracking-tighter mb-6">MedLink<span className="text-blue-200">.</span></h1>
            <p className="text-lg text-blue-100 leading-relaxed mb-8">
              Join our unified healthcare ecosystem. Manage records, synchronize with pharmacies, and take control of your health journey.
            </p>
            <div className="flex gap-4 items-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <div className="w-12 h-12 rounded-full bg-blue-400/30 flex items-center justify-center shadow-lg">
                    <HiOutlineShieldCheck className="text-2xl text-white" />
                </div>
                <p className="text-sm font-medium">Enterprise-grade security protocols active.</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex flex-col relative overflow-y-auto">
        <div className="absolute top-6 right-6 z-50">
          <button 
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
            className="w-full max-w-[520px]"
          >
            <div className="mb-10">
              <h2 className={`text-4xl font-black mb-2 tracking-tight ${isLight ? 'text-[#1B254B]' : 'text-white'}`}>Create Account</h2>
              <p className={`${isLight ? 'text-slate-500' : 'text-slate-400'} font-medium`}>Get started with your MedLink profile</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {errorMessageUser && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-black text-center uppercase tracking-widest">
                  {errorMessageUser}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormInput label="Full Name" name="name" icon={HiOutlineUser} placeholder="John Doe" />
                <FormInput label="Email Address" name="email" type="email" icon={HiOutlineEnvelope} placeholder="john@medlink.com" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormInput label="Phone Number" name="phone" icon={HiOutlinePhone} placeholder="0123456789" />
                <FormInput label="Primary Location" name="location" icon={HiOutlineMapPin} placeholder="Cairo, Egypt" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormInput label="Access Password" name="password" type="password" icon={HiOutlineLockClosed} placeholder="••••••" />
                <FormInput label="Confirm Password" name="confirmPassword" type="password" icon={HiOutlineLockClosed} placeholder="••••••" />
              </div>

              <Button
                isLoading={loading}
                type="submit"
                className="w-full h-12 mt-4 bg-[#1B63F3] text-white font-black uppercase tracking-widest rounded-xl shadow-[0_10px_20px_rgba(27,99,243,0.3)] hover:bg-[#1552cc] transition-all"
              >
                Complete Registration
              </Button>
            </form>

            <p className={`mt-8 text-center text-sm font-bold ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              Already a member? <Link to="/login" className="text-[#1B63F3] hover:underline ml-1 font-black">Sign In</Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
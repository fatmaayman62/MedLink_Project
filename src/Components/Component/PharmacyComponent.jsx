import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  IoLocationOutline, 
  IoCallOutline, 
  IoLogoWhatsapp,
  IoCheckmarkSharp,
  IoStar
} from "react-icons/io5";

const PharmacyComponent = ({ data, isSearchActive, onBuy }) => {
  const navigate = useNavigate();

  // روابط التوجيه والتواصل
  const whatsappUrl = `https://wa.me/${data.pharmcy_phone}`;
  const phoneUrl = `tel:${data.pharmcy_phone}`;
  const profilePath = `/user/pharmacy_profile/${data.pharmcy_id}/${data.Rate}`;

  const handleProfileClick = () => {
    navigate(profilePath);
  };

  return (
    <motion.div
      layout
      className="bg-white dark:bg-[#1C2128] rounded-[2.5rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none border border-slate-100 dark:border-slate-800 flex flex-col gap-4 transition-all hover:shadow-md h-full"
    >
      {/* 1. Profile Section (Clickable Area) */}
      <div 
        onClick={handleProfileClick}
        className="flex items-start gap-4 cursor-pointer group"
      >
        <div className="h-12 w-12 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-[#1B63F3] dark:text-blue-400 font-bold text-xl border border-slate-100 dark:border-slate-700 flex-shrink-0 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors">
          {data.pharmacy_name?.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-slate-800 dark:text-white text-base uppercase tracking-tight truncate group-hover:text-[#1B63F3] dark:group-hover:text-blue-400 transition-colors">
            {data.pharmacy_name}
          </h3>
          <div className="flex items-center gap-1 mt-0.5">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <IoStar key={i} size={12} className={i < Math.floor(data.Rate) ? "fill-current" : "text-slate-200 dark:text-slate-700"} />
              ))}
              <span className="ml-1 text-xs font-bold text-slate-600 dark:text-slate-400">{data.Rate}</span>
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-xs font-medium ml-1">
              ({data.comments_count || 0}) Reviews
            </span>
          </div>
        </div>
      </div>

      {/* 2. Medicine Details (Conditional Display) */}
      {isSearchActive ? (
        <div className="mt-2">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
            {data.Name} <span className="text-[#1B63F3] dark:text-blue-400">{data.Price}</span> <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">EGP</span>
          </h2>
          <p className="text-[12px] ms-1.5 text-gray-400 mt-1">{data.Description}</p>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full mt-3 text-[11px] font-bold border border-transparent dark:border-slate-700">
            <IoCheckmarkSharp size={14} className="text-blue-500 dark:text-blue-400" />
            In Stock: {data.Quantity} units
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center">
          <p className="text-xs text-slate-400 dark:text-slate-500 italic font-medium tracking-tight">Search for medication to see price</p>
        </div>
      )}

      {/* 3. Location Display */}
      <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm mt-1">
        <IoLocationOutline size={16} className="text-[#1B63F3] dark:text-blue-400" />
        <span className="font-medium uppercase text-[11px] tracking-tighter">{data.Location}</span>
      </div>

      {/* 4. Action Buttons Section */}
      <div className="flex items-center gap-2 mt-2">
        {/* Navigate (WhatsApp) */}
        <a 
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-100 dark:border-slate-700 hover:bg-green-50 dark:hover:bg-green-900/20 hover:text-green-600 dark:hover:text-green-400 hover:border-green-100 transition-all"
        >
          <IoLogoWhatsapp size={16} />
          Navigate
        </a>
        
        {/* Call Button */}
        <a 
          href={phoneUrl}
          className="flex-1 h-11 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-100 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-100 transition-all"
        >
          <IoCallOutline size={16} />
          Call
        </a>

        {/* Order Button (Search only) */}
        {isSearchActive && (
          <button 
            onClick={onBuy}
            className="flex-1 h-11 rounded-xl bg-[#2D7FFF] text-white font-bold text-xs flex items-center justify-center transition-all hover:bg-blue-600 shadow-md shadow-blue-500/10 active:scale-95 border border-transparent"
          >
            Order
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default PharmacyComponent;
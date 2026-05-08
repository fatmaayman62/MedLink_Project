import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { IoSearchOutline, IoCloseOutline } from "react-icons/io5";
import { Spinner } from "@heroui/react";

const SearchMedicineComponent = ({ searchTerm, onSearchChange, setIsDropdownOpen, isOpen, results, onSelect, isLoading }) => (
  <div className="max-w-2xl mx-auto relative z-[50]">
    
    {/* Input Box */}
    <div className={`flex items-center bg-white dark:bg-[#161B22] rounded-xl px-4 border transition-all duration-300 ${isOpen ? 'border-[#1B63F3] ring-2 ring-blue-500/10' : 'border-slate-200 dark:border-slate-800'}`}>
      {isLoading ? <Spinner size="sm" /> : <IoSearchOutline className="text-slate-400" size={18} />}
      <input
        type="text"
        placeholder="Search for medication..."
        className="flex-1 h-12 bg-transparent outline-none px-3 text-sm font-medium"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        onFocus={() => searchTerm.length >= 2 && setIsDropdownOpen(true)}
      />
      {searchTerm && (
        <button onClick={() => { onSearchChange(""); setIsDropdownOpen(false); }}>
          <IoCloseOutline size={20} className="text-slate-400 hover:text-red-500" />
        </button>
      )}
    </div>

    {/* Click Outside to Close */}
    {isOpen && <div className="fixed inset-0 z-[-1]" onClick={() => setIsDropdownOpen(false)} />}

    {/* Dropdown */}
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
          className="absolute top-full left-0 right-0 mt-2 bg-white/90 dark:bg-[#161B22]/90 backdrop-blur-md rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        >
          <div className="max-h-60 overflow-y-auto">
            {results?.length > 0 ? (
              results.map((item, i) => (
                <div 
                  key={i} 
                  className="px-5 py-3 hover:bg-[#1B63F3] hover:text-white cursor-pointer flex items-center justify-between group transition-colors"
                  onClick={() => onSelect(item.Name)}
                >
                  <span className="text-sm font-semibold">{item.Name}</span>
                  <span className="text-[10px] font-bold opacity-0 group-hover:opacity-100 uppercase">Select</span>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs">No matching results</div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default SearchMedicineComponent;
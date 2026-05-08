import React, { useState, useEffect, useContext } from "react";
import { SearchMedicine } from "../AllAPIS";
import SearchMedicineComponent from "../Component/SearchMedicineComponent";
import PharmacyComponent from "../Component/PharmacyComponent";
import { CounterShoppingList } from "../Context/CounterShoppingListProvider";
import { motion, AnimatePresence } from "framer-motion";

export default function Medicines() {
  const { setCounter } = useContext(CounterShoppingList);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isApiLoading, setIsApiLoading] = useState(false);
  const [apiData, setApiData] = useState([]);
  const [selectedMed, setSelectedMed] = useState(null);

  const STATIC_NEARBY = [
    { pharmcy_id: 1, pharmacy_name: "El-Ezaby Pharmacy", Rate: 4.9, Location: "Nasr City", Price: "---" },
    { pharmcy_id: 2, pharmacy_name: "Seif Pharmacies", Rate: 4.8, Location: "Maadi", Price: "---" },
    { pharmcy_id: 3, pharmacy_name: "Misr Pharmacies", Rate: 4.7, Location: "Dokki", Price: "---" },
    { pharmcy_id: 4, pharmacy_name: "19011 Pharmacy", Rate: 4.5, Location: "Sheraton", Price: "---" },
  ];
  const [displayResults, setDisplayResults] = useState(STATIC_NEARBY);

  const handleSearchChange = async (val) => {
    setSearchTerm(val);
    if (val.trim().length >= 2) {
      setIsApiLoading(true);
      try {
        const res = await SearchMedicine(val);
        setApiData(res || []);
        setIsDropdownOpen(true);
      } catch (err) { setApiData([]); } finally { setIsApiLoading(false); }
    } else {
      setIsDropdownOpen(false);
      setApiData([]);
    }
  };

  const handleSelection = (medName) => {
    setSearchTerm(medName);
    setIsDropdownOpen(false);
    const matches = apiData.filter(item => item.Name === medName);
    if (matches.length > 0) {
      setSelectedMed(matches[0]);
      setDisplayResults(matches);
    }
  };

  useEffect(() => {
    if (!searchTerm) {
      setSelectedMed(null);
      setDisplayResults(STATIC_NEARBY);
    }
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0E14] text-slate-900 dark:text-slate-100 pt-20 md:pt-28 pb-10 transition-colors duration-300">
      <div className="container mx-auto  ">
        
        {/* Header Section */}
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight italic">
            Search <span className="text-[#1B63F3]">Medicine</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base mt-1">Find availability in nearby pharmacies.</p>
        </header>

        {/* Search Bar */}
        <SearchMedicineComponent 
          setIsDropdownOpen={setIsDropdownOpen}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          isOpen={isDropdownOpen}
          results={apiData}
          onSelect={handleSelection}
          isLoading={isApiLoading}
        />
        
        {/* Grid Section */}
        <section className="mt-12">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">
              {selectedMed ? "Search Results" : "Top Pharmacies"}
            </h2>
            <div className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800"></div>
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {displayResults.map((item, idx) => (
                <PharmacyComponent 
                  key={item.pharmcy_id || idx} 
                  data={item} 
                  isSearchActive={!!selectedMed} 
                  onBuy={() => setCounter(c => c + 1)} 
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
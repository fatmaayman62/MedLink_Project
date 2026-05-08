import React, { useState } from 'react';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { FaPhoneAlt, FaMapMarkerAlt, FaTruck, FaBriefcaseMedical, FaTrashAlt } from "react-icons/fa";
import { MdOutlineClose, MdPayment } from "react-icons/md";

const Cart = () => {
  const [cartData, setCartData] = useState([
    {
      id: 1,
      pharmacyName: "Al-Ezaby Pharmacy",
      location: "Dokki, Giza",
      medicines: [
        { id: 101, name: "Panadol Extra", price: 50, quantity: 2 },
        { id: 102, name: "Augmentin 1g (Tablet)", price: 90, quantity: 1 },
      ],
      isOpen: true,
    },
    {
      id: 2,
      pharmacyName: "Misr Pharmacy",
      location: "Nasr City, Cairo",
      medicines: [
        { id: 201, name: "C-Retard 500mg", price: 30, quantity: 3 },
      ],
      isOpen: false,
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  const togglePharmacy = (id) => {
    setCartData(prev => prev.map(item => 
      item.id === id ? { ...item, isOpen: !item.isOpen } : item
    ));
  };

  const updateQuantity = (pharmacyId, medId, delta) => {
    setCartData(prev => prev.map(pharmacy => {
      if (pharmacy.id === pharmacyId) {
        return {
          ...pharmacy,
          medicines: pharmacy.medicines.map(med => 
            med.id === medId ? { ...med, quantity: Math.max(1, med.quantity + delta) } : med
          )
        };
      }
      return pharmacy;
    }));
  };

  const handleOrderClick = (pharmacy) => {
    setSelectedPharmacy(pharmacy);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 mt-16 dark:bg-[#0f172a] transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">My Shopping Cart</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your medical orders by pharmacy</p>
        </header>

        <div className="space-y-6">
          {cartData.map((pharmacy) => {
            const totalAmount = pharmacy.medicines.reduce((acc, med) => acc + (med.price * med.quantity), 0);
            
            return (
              <div key={pharmacy.id} className="bg-white dark:bg-[#1e293b] rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                {/* Pharmacy Header */}
                <div 
                  className="p-6 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all"
                  onClick={() => togglePharmacy(pharmacy.id)}
                >
                  <div className="flex items-center gap-5">
                    <div className="bg-blue-600 p-3.5 rounded-2xl text-white shadow-lg shadow-blue-200 dark:shadow-none">
                      <FaBriefcaseMedical size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-slate-800 dark:text-white">{pharmacy.pharmacyName}</h3>
                      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-1">
                        <FaMapMarkerAlt size={12} className="text-blue-500" />
                        <span>{pharmacy.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="hidden md:block text-right mr-4">
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Items Cost</p>
                      <p className="font-bold text-lg text-blue-600">{totalAmount} EGP</p>
                    </div>
                    {pharmacy.isOpen ? <IoIosArrowUp size={24} /> : <IoIosArrowDown size={24} />}
                  </div>
                </div>

                {/* Medicines List */}
                {pharmacy.isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-700 bg-slate-50/30 dark:bg-slate-900/20">
                    <div className="space-y-4">
                      {pharmacy.medicines.map((med) => (
                        <div key={med.id} className="flex flex-wrap items-center justify-between p-4 bg-white dark:bg-[#1e293b] rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                          <div className="flex-1 min-w-[200px]">
                            <h4 className="font-semibold text-slate-800 dark:text-white">{med.name}</h4>
                            <p className="text-sm text-blue-500 font-medium">{med.price} EGP / item</p>
                          </div>
                          
                          <div className="flex items-center gap-6 mt-4 sm:mt-0">
                            {/* Quantity Selector */}
                            <div className="flex items-center border border-slate-200 dark:border-slate-600 rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-800">
                              <button onClick={(e) => {e.stopPropagation(); updateQuantity(pharmacy.id, med.id, -1)}} className="px-3 py-1 hover:bg-slate-200 dark:hover:bg-slate-700 dark:text-white transition-colors">-</button>
                              <span className="px-4 py-1 text-sm font-bold dark:text-white border-x border-slate-200 dark:border-slate-600">{med.quantity}</span>
                              <button onClick={(e) => {e.stopPropagation(); updateQuantity(pharmacy.id, med.id, 1)}} className="px-3 py-1 hover:bg-slate-200 dark:hover:bg-slate-700 dark:text-white transition-colors">+</button>
                            </div>
                            
                            <div className="w-24 text-right">
                              <p className="font-bold text-slate-900 dark:text-white">{med.price * med.quantity} EGP</p>
                            </div>
                            
                            <button className="text-slate-300 hover:text-red-500 transition-colors">
                              <FaTrashAlt size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Button */}
                    <div className="mt-6 p-5 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <span className="text-slate-600 dark:text-slate-400 font-medium block text-sm uppercase tracking-wider">Total for this pharmacy</span>
                        <span className="text-3xl font-black text-blue-600">{totalAmount} EGP</span>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleOrderClick(pharmacy); }}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-10 py-4 rounded-xl shadow-lg shadow-blue-200 dark:shadow-none transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                      >
                        <FaTruck /> Place Order Now
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Checkout Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="bg-white dark:bg-[#1e293b] w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Delivery Information</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-full transition-colors">
                  <MdOutlineClose size={24} className="dark:text-white" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase tracking-widest mb-1">Store</p>
                  <p className="font-bold text-slate-900 dark:text-white">{selectedPharmacy?.pharmacyName}</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 ml-1">Your Address</label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-4 top-4 text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="Building, Street, Area..." 
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 ml-1">Contact Number</label>
                    <div className="relative">
                      <FaPhoneAlt className="absolute left-4 top-4 text-slate-400" />
                      <input 
                        type="tel" 
                        placeholder="01xxxxxxxxx" 
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white transition-all"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl text-green-700 dark:text-green-300 text-sm">
                  <MdPayment size={20} />
                  <span>Payment: <strong>Cash on Delivery</strong></span>
                </div>
              </div>

              <button 
                onClick={() => { alert("Order placed! You will pay at delivery."); setIsModalOpen(false); }}
                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl transition-all active:scale-[0.97]"
              >
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
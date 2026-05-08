import React, { useContext, useState } from "react";
import axios from "axios";
import { IoIosWarning } from "react-icons/io";
import { GiMedicinePills } from "react-icons/gi";
import { FaCalendarAlt } from "react-icons/fa"; 
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { 
  Button, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, 
  useDisclosure, Input,
  Select,
  SelectItem
} from "@heroui/react";
import { StockContext } from "../Contexts/StockContext";
import { UserContextMain } from "../../ChooseUserPage/UserContext";
import AddMedicine from "../Components/AddMedicine";
import StaticMedicineTable from "../Components/StaticMedicineTable";
import { createMedicine } from "../AllAPISPharmacy";

export default function InventoryManagement() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { userAuth } = useContext(UserContextMain);
  const { data, lowStock, expiringDate, getTotalForAllMedicines, refreshStock } = useContext(StockContext);
  
  const pharmacyId = userAuth?.id || 1; 
  const BASE_URL = "http://localhost:5000/pharmacy";

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    expiryDate: "",
    manufacturer: "",
    category: "",
    description: ""
  });

  const handleSubmit = async () => {
    try {
      let x= {
        pharmacyId: Number(pharmacyId),
        name: formData.name,
        manufacturer: formData.manufacturer || "N/A",
        category: formData.category || "General",
        description: formData.description || "Added manually",
        price: Number(formData.price),
        quantity: Number(formData.quantity),
        expiryDate: formData.expiryDate
      };
      let res=await createMedicine(x)
      
      onClose();
      refreshStock();
      resetForm();
    } catch (err) {
      console.error("Submission Error:", err);
    
    }
  };

  const resetForm = () => {
    setFormData({ name: "", price: "", quantity: "", expiryDate: "", manufacturer: "", category: "", description: "" });
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <AddMedicine onOpen={onOpen} />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Medicines", value: data.length, icon: <GiMedicinePills />, color: "bg-blue-500", textColor: "text-blue-500" },
          { label: "Low Stock Alerts", value: lowStock.length, icon: <IoIosWarning />, color: "bg-red-500", textColor: "text-red-500", sub: "Action required" },
          { label: "Expiring Soon", value: expiringDate?.length, icon: <FaCalendarAlt />, color: "bg-orange-500", textColor: "text-orange-500", sub: "Within 30 days" },
          { label: "Total Inventory Value", value: `EGP ${getTotalForAllMedicines()}`, icon: <FaMoneyBill1Wave />, color: "bg-emerald-500", textColor: "text-emerald-500", sub: "Updated today" },
        ].map((card, i) => (
          <div key={i} className="bg-white dark:bg-[#111c44] p-6 rounded-[30px] border border-transparent dark:border-white/5 shadow-xl shadow-gray-200/50 dark:shadow-none flex flex-col justify-between h-40">
            <div className={`w-12 h-12 ${card.color} rounded-2xl flex justify-center items-center text-white shadow-lg shadow-${card.color.split('-')[1]}-500/20`}>
              {card.icon}
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{card.label}</span>
              <div className="flex items-baseline gap-2">
                <span className={`text-2xl font-black ${card.textColor || 'text-[#1B254B] dark:text-white'}`}>{card.value}</span>
                {card.sub && <span className="text-[10px] font-bold text-slate-400">{card.sub}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>


      {/* Search & Filter Bar */}
      <div className="bg-white dark:bg-[#111c44] p-4 rounded-[24px] shadow-md flex flex-wrap md:flex-nowrap gap-4 items-center border border-slate-100 dark:border-white/5">
        <Input
          placeholder="Search by name, code, or category..."
          className="w-full md:w-1/2"
          variant="flat"
          radius="lg"
        />
        <Select label="Category" className="w-full md:w-1/4" variant="flat" radius="lg">
          <SelectItem key="painkiller">Painkiller</SelectItem>
          <SelectItem key="antibiotic">Antibiotic</SelectItem>
        </Select>
        <Select label="Stock State" className="w-full md:w-1/4" variant="flat" radius="lg">
          <SelectItem key="in">In Stock</SelectItem>
          <SelectItem key="low">Low Stock</SelectItem>
          <SelectItem key="out">Out of Stock</SelectItem>
        </Select>
      </div>

      <StaticMedicineTable />


{/* PROFESSIONAL COMPACT MODAL */}
      <Modal 
        backdrop="blur" 
        isOpen={isOpen} 
        onClose={onClose} 
        size="2xl" 
        classNames={{
          base: "rounded-[24px] dark:bg-[#111c44] border border-slate-200 dark:border-white/10 shadow-2xl",
          header: "px-6 pt-6 pb-2",
          body: "px-6 py-2",
          footer: "px-6 pb-6 pt-2",
        }}
      >
        <ModalContent>
          <ModalHeader className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex justify-center items-center">
              <GiMedicinePills className="text-blue-500 text-xl" />
            </div>
            <div className="flex flex-col">
              <h2 className="text-lg font-black text-[#1B254B] dark:text-white leading-tight">Inventory Entry</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[1px]">Warehouse Management System</p>
            </div>
          </ModalHeader>
          
          <ModalBody className="space-y-4">
            {/* Main Row: Name & Expiry */}
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-8">
                <Input
                  label="Product Name"
                  placeholder="Enter name"
                  variant="bordered"
                  radius="lg"
                  className="font-semibold"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="col-span-4">
                <Input 
                  label="Expiry" 
                  type="date" 
                  variant="bordered"
                  radius="lg"
                  value={formData.expiryDate} 
                  onChange={(e) => setFormData({...formData, expiryDate: e.target.value})} 
                />
              </div>
            </div>

            {/* Middle Row: Stats */}
            <div className="grid grid-cols-3 gap-3">
              <Input 
                label="Unit Price" 
                placeholder="0.00"
                variant="bordered"
                radius="lg"
                startContent={<span className="text-slate-400 text-xs font-bold">EGP</span>}
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})} 
              />
              <Input 
                label="Stock Quantity" 
                placeholder="0"
                variant="bordered"
                radius="lg"
                value={formData.quantity} 
                onChange={(e) => setFormData({...formData, quantity: e.target.value})} 
              />
              <Input 
                label="Category" 
                placeholder="Type"
                variant="bordered"
                radius="lg"
                value={formData.category} 
                onChange={(e) => setFormData({...formData, category: e.target.value})} 
              />
            </div>

            {/* Details Row: Manufacturer & Description */}
            <div className="grid grid-cols-12 gap-3 p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5">
              <div className="col-span-4">
                <Input 
                  label="Manufacturer" 
                  variant="underlined"
                  placeholder="Company"
                  size="sm"
                  value={formData.manufacturer} 
                  onChange={(e) => setFormData({...formData, manufacturer: e.target.value})} 
                />
              </div>
              <div className="col-span-8">
                <Input 
                  label="Short Description" 
                  variant="underlined"
                  placeholder="Usage notes..."
                  size="sm"
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})} 
                />
              </div>
            </div>
          </ModalBody>

          <ModalFooter>
            <Button 
              variant="light" 
              onPress={onClose} 
              className="font-bold text-slate-500 rounded-xl"
            >
              Cancel
            </Button>
            <Button 
              className="bg-[#1B63F3] text-white font-black px-10 rounded-xl shadow-lg hover:shadow-blue-500/30 transition-all" 
              onPress={handleSubmit}
            >
              Confirm Entry
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
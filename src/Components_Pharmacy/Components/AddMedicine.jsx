import { Button, Input, ModalBody, ModalHeader, Select, SelectItem } from "@heroui/react";
import React from "react";
import { IoIosAdd } from "react-icons/io";

function AddMedicine({ onOpen }) {
  return (
    <>
      <div className="header flex justify-between items-end pb-2 border-b border-slate-200 dark:border-slate-700 max-sm:flex-col max-sm:items-start max-sm:space-y-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-[#1B254B] dark:text-white">
            Inventory <span className="text-[#1B63F3]">Management</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
            Monitor and control institutional pharmaceutical stock.
          </p>
        </div>
        <Button
          onPress={onOpen}
          className="bg-[#1B63F3] text-white font-bold px-6 h-12 rounded-2xl shadow-lg shadow-blue-500/30 hover:scale-105 transition-transform"
          startContent={<IoIosAdd className="text-2xl" />}
        >
          Add New Medicine
        </Button>
      </div>

     
    </>
  );
}

export default AddMedicine;

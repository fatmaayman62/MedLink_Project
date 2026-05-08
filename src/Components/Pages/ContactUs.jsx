import { Button, Input, Textarea } from "@heroui/react";
import React from "react";
import { HiOutlineMail, HiOutlineUser, HiOutlineChatAlt2 } from "react-icons/hi";

export default function ContactUs() {
  return (
    // Reduced pt-24 to pt-20 for a tighter fit near the Navbar
    <div className="min-h-screen flex items-start justify-center bg-gray-50 dark:bg-[#121b2c] transition-colors duration-300 px-4 pt-20 pb-10">
      
      {/* Reduced p-8 to p-6 and max-w-lg to max-w-md for a slimmer look */}
      <div className="bg-white dark:bg-[#1D293D] text-slate-900 dark:text-slate-100 border border-gray-100 dark:border-gray-800 shadow-xl rounded-[2rem] p-6 md:p-8 max-w-md w-full">
        
        {/* Compact Header Section */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl mb-3">
            <HiOutlineChatAlt2 size={24} />
          </div>
          <h1 className="text-xl md:text-2xl font-black tracking-tight">
            Contact <span className="text-blue-600">Us</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
            Need help? Send us a quick message.
          </p>
        </div>

        {/* Compact Form Section */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <Input
            type="text"
            label="Name"
            variant="flat" // 'flat' is more compact than 'bordered'
            radius="lg"
            placeholder="Your name"
            startContent={<HiOutlineUser className="text-gray-400" size={18} />}
            classNames={{
              label: "font-bold text-gray-600 dark:text-gray-400 text-xs",
              inputWrapper: "bg-gray-100/50 dark:bg-gray-800/50 hover:bg-gray-200/50 dark:hover:bg-gray-800 transition-colors",
            }}
          />

          <Input
            type="email"
            label="Email"
            variant="flat"
            radius="lg"
            placeholder="example@mail.com"
            startContent={<HiOutlineMail className="text-gray-400" size={18} />}
            classNames={{
              label: "font-bold text-gray-600 dark:text-gray-400 text-xs",
              inputWrapper: "bg-gray-100/50 dark:bg-gray-800/50 hover:bg-gray-200/50 dark:hover:bg-gray-800 transition-colors",
            }}
          />

          <Textarea
            label="Message"
            variant="flat"
            radius="lg"
            minRows={3} // Reduced from 4 to 3
            placeholder="Write here..."
            classNames={{
              label: "font-bold text-gray-600 dark:text-gray-400 text-xs",
              inputWrapper: "bg-gray-100/50 dark:bg-gray-800/50 hover:bg-gray-200/50 dark:hover:bg-gray-800 transition-colors",
            }}
          />

          <Button 
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-all rounded-xl shadow-md"
            color="primary"
          >
            Send Message
          </Button>
        </form>

        <p className="mt-6 text-center text-[10px] text-gray-400 uppercase tracking-widest font-bold">
          Quick Support
        </p>
      </div>
    </div>
  );
}
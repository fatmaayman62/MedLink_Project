import React, { useContext, useEffect, useState } from "react";
import { Button, Chip, Divider } from "@heroui/react";
import { GetAllOrders } from "../AllAPIS";
import { UserContextMain } from "../../ChooseUserPage/UserContext";
import { HiOutlineShoppingBag, HiOutlineCalendar, HiOutlineOfficeBuilding, HiOutlineRefresh } from "react-icons/hi";

function Order_history() {
  const [ordersData, setOrdersData] = useState([]);
  const { userAuth } = useContext(UserContextMain);
  const userId = userAuth?.id;

  async function getOrder(x) {
    let res = await GetAllOrders(x);
    setOrdersData(res || []);
  }

  useEffect(() => {
    if (userId) getOrder(userId);
  }, [userId]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed": return "success";
      case "Cancelled": return "danger";
      case "Pending": return "warning";
      case "Approved": return "primary";
      default: return "default";
    }
  };

  const pharmacyNames = { 1: "El Ezaby", 2: "Seif" };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121b2c] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
              Order <span className="text-blue-600">History</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Track and manage your recent pharmacy purchases.
            </p>
          </div>
          <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
            Total Orders: <span className="text-blue-600">{ordersData.length}</span>
          </div>
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ordersData.map((order) => (
            <div
              key={order.order_id}
              className="bg-white dark:bg-[#1D293D] rounded-[2rem] p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Top Row: Order ID & Status */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl">
                    <HiOutlineShoppingBag size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-gray-900 dark:text-white">Order #{order.order_id}</h3>
                    <div className="flex items-center gap-1 text-[11px] text-gray-400 font-bold">
                      <HiOutlineCalendar />
                      {new Date(order.order_date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <Chip 
                  variant="flat" 
                  color={getStatusColor(order.status)} 
                  size="sm" 
                  className="font-bold text-[10px] uppercase px-2"
                >
                  {order.status || "Unknown"}
                </Chip>
              </div>

              {/* Pharmacy Info */}
              <div className="flex items-center gap-2 mb-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-transparent group-hover:border-blue-100 dark:group-hover:border-blue-900/30 transition-all">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px] font-black">
                  {(pharmacyNames[order.pharmacy_id] || "P").charAt(0)}
                </div>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                  {pharmacyNames[order.pharmacy_id] || "Pharmacy"}
                </span>
              </div>

              {/* Items Summary */}
              <div className="space-y-2 mb-6">
                {order.items?.slice(0, 2).map((item, i) => (
                  <div key={i} className="flex justify-between text-xs">
                    <span className="text-gray-500 dark:text-gray-400 truncate max-w-[150px]">{item.name}</span>
                    <span className="font-bold text-gray-700 dark:text-gray-200">×{item.quantity}</span>
                  </div>
                ))}
                {order.items?.length > 2 && (
                  <p className="text-[10px] text-blue-500 font-black uppercase tracking-tighter">
                    + {order.items.length - 2} additional items
                  </p>
                )}
              </div>

              <Divider className="mb-4 opacity-50" />

              {/* Bottom Row: Price & Action */}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Total Amount</p>
                  <p className="text-xl font-black text-blue-600 dark:text-blue-400">
                    {order.total_price} <span className="text-xs font-bold">EGP</span>
                  </p>
                </div>
                <Button 
                  size="sm"
                  variant="shadow"
                  color="primary"
                  startContent={<HiOutlineRefresh />}
                  className="rounded-xl font-bold px-4 h-10 shadow-blue-200 dark:shadow-none"
                >
                  Re-Order
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {ordersData.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400 mb-4">
              <HiOutlineShoppingBag size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">No orders yet</h3>
            <p className="text-gray-500 max-w-xs mx-auto">When you order medicines, they will appear here in your history.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Order_history;
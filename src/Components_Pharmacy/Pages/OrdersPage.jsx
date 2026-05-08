import React, { useState, useMemo } from "react";
import { 
  Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, 
  Chip, User, Button, Input, Select, SelectItem,
  Modal, ModalContent, ModalHeader, ModalBody, useDisclosure
} from "@heroui/react";
import { FaEye, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { FiPackage, FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";

const OrdersPage = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  const [filterValue, setFilterValue] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortDescriptor, setSortDescriptor] = useState("newest");

  const ordersData = [
    {
      id: "2",
      client: { name: "Sara Ali", email: "saraalaa@gmail.com" },
      delivery: { phone: "01012345678", location: "Cairo, Nasr City, St. 15" },
      totalPrice: 35.00,
      status: "Cancelled",
      medicines: [{ name: "Brufen", qty: 1, price: "35.00" }]
    },
    {
      id: "15",
      client: { name: "Abdo", email: "abdo@gmail.com" },
      delivery: { phone: "01198765432", location: "Giza, Dokki, Appt 4" },
      totalPrice: 72.00,
      status: "Cancelled",
      medicines: [
        { name: "Panadol", qty: 1, price: "22.00" },
        { name: "Augmentin", qty: 1, price: "50.00" }
      ]
    },
    {
      id: "16",
      client: { name: "Abdo", email: "abdo@gmail.com" },
      delivery: { phone: "01234455667", location: "Alexandria, Stanley" },
      totalPrice: 72.00,
      status: "Pending",
      medicines: [{ name: "Panadol", qty: 1, price: "72.00" }]
    },
    {
      id: "29",
      client: { name: "Abdo", email: "abdo@gmail.com" },
      delivery: { phone: "01066778899", location: "Maadi, Degla, Villa 9" },
      totalPrice: 1210.00,
      status: "Processing",
      medicines: [{ name: "Augmentin", qty: 20, price: "1210.00" }]
    }
  ];

  const filteredItems = useMemo(() => {
    let filteredOrders = [...ordersData];
    if (filterValue) {
      filteredOrders = filteredOrders.filter((order) =>
        order.client.name.toLowerCase().includes(filterValue.toLowerCase()) ||
        order.id.includes(filterValue)
      );
    }
    if (statusFilter !== "all") {
      filteredOrders = filteredOrders.filter((order) => 
        order.status.toLowerCase() === statusFilter.toLowerCase()
      );
    }
    filteredOrders.sort((a, b) => {
      if (sortDescriptor === "price") return b.totalPrice - a.totalPrice;
      return parseInt(b.id) - parseInt(a.id);
    });
    return filteredOrders;
  }, [filterValue, statusFilter, sortDescriptor]);

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    onOpen();
  };

  return (
    <div className="py-2 md:py-4  min-h-screen transition-colors">
      
      {/* PAGE TITLE */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-black text-[#1B254B] dark:text-white">
          Orders <span className="text-[#1B63F3]">Management</span>
        </h1>
        <p className="text-slate-400 dark:text-slate-500 font-bold mt-1">Monitor and process incoming pharmaceutical requests.</p>
      </div>

      {/* STATS SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard label="Total Orders" value="28" icon={<FiPackage />} color="bg-blue-500" />
        <StatCard label="Pending" value="12" icon={<FiClock />} color="bg-orange-500" />
        <StatCard label="Successful" value="14" icon={<FiCheckCircle />} color="bg-emerald-500" />
        <StatCard label="Cancelled" value="2" icon={<FiXCircle />} color="bg-red-500" />
      </div>

      {/* FILTER BAR */}
<div className="flex flex-col lg:flex-row items-center gap-4 mb-8 rounded-[30px] p-4 bg-white dark:bg-[#111c44] shadow-xl shadow-gray-200/20 dark:shadow-none border border-white dark:border-white/5 transition-all">
  {/* Search Input */}
  <Input
    isClearable
    placeholder="Search by Order ID or Client Name..."
    className="w-full lg:w-2/3"
    variant="flat"
    radius="xl"
    size="lg"
    value={filterValue}
    onValueChange={setFilterValue}
    startContent={<IoIosSearch className="text-slate-400 text-2xl" />}
    classNames={{
      inputWrapper: "bg-[#F8FAFD] dark:bg-[#0b1437] shadow-none h-14 hover:bg-slate-100 dark:hover:bg-[#1b254b] transition-colors",
      input: "text-sm font-medium"
    }}
  />

  {/* Filter & Sort Actions */}
  <div className="flex w-full lg:w-1/3 gap-3">
    <Select 
      placeholder="Status" 
      variant="flat" 
      radius="xl" 
      className="flex-1"
      classNames={{ 
        trigger: "bg-[#F8FAFD] dark:bg-[#0b1437] h-14 shadow-none hover:bg-slate-100 dark:hover:bg-[#1b254b] transition-colors",
        value: "text-sm font-bold text-[#1B254B] dark:text-white"
      }}
      selectedKeys={[statusFilter]}
      onChange={(e) => setStatusFilter(e.target.value)}
    >
      <SelectItem key="all" className="font-medium text-[#1B254B]">All Status</SelectItem>
      <SelectItem key="pending" className="font-medium text-[#1B254B]">Pending</SelectItem>
      <SelectItem key="processing" className="font-medium text-[#1B254B]">Processing</SelectItem>
      <SelectItem key="cancelled" className="font-medium text-[#1B254B]">Cancelled</SelectItem>
    </Select>

    <Select 
      placeholder="Sort By" 
      variant="flat" 
      radius="xl" 
      className="flex-1"
      classNames={{ 
        trigger: "bg-[#F8FAFD] dark:bg-[#0b1437] h-14 shadow-none hover:bg-slate-100 dark:hover:bg-[#1b254b] transition-colors",
        value: "text-sm font-bold text-[#1B254B] dark:text-white"
      }}
      selectedKeys={[sortDescriptor]}
      onChange={(e) => setSortDescriptor(e.target.value)}
    >
      <SelectItem key="newest" className="font-medium text-[#1B254B]">Newest First</SelectItem>
      <SelectItem key="price" className="font-medium text-[#1B254B]">Highest Price</SelectItem>
    </Select>
  </div>
</div>

      {/* ORDERS TABLE */}
      <div className="bg-white dark:bg-[#111c44] rounded-[30px] md:rounded-[40px] p-4 md:p-6 shadow-xl shadow-gray-200/20 dark:shadow-none border border-white dark:border-white/5 overflow-x-auto">
        <Table removeWrapper aria-label="Orders table" className="min-w-[800px]">
          <TableHeader>
            <TableColumn className="bg-transparent text-slate-400 font-bold text-[11px] uppercase tracking-widest">ORDER ID</TableColumn>
            <TableColumn className="bg-transparent text-slate-400 font-bold text-[11px] uppercase tracking-widest">CLIENT</TableColumn>
            <TableColumn className="bg-transparent text-slate-400 font-bold text-[11px] uppercase tracking-widest">DELIVERY DETAILS</TableColumn>
            <TableColumn className="bg-transparent text-slate-400 font-bold text-[11px] uppercase tracking-widest">TOTAL PRICE</TableColumn>
            <TableColumn className="bg-transparent text-slate-400 font-bold text-[11px] uppercase tracking-widest">STATUS</TableColumn>
            <TableColumn className="bg-transparent text-slate-400 font-bold text-[11px] uppercase tracking-widest text-center">ACTIONS</TableColumn>
          </TableHeader>
          <TableBody emptyContent={"No orders found matching your search."}>
            {filteredItems.map((order) => (
              <TableRow key={order.id} className="border-b border-slate-50 dark:border-white/5 last:border-none">
                <TableCell className="font-bold text-[#1B254B] dark:text-blue-400">#{order.id}</TableCell>
                <TableCell>
                  <User 
                    name={<span className="dark:text-white">{order.client.name}</span>}
                    description={order.client.email}
                    avatarProps={{ size: "sm", className: "bg-blue-100 text-blue-600 font-bold" }}
                  />
                </TableCell>
                <TableCell>
                  <div className="text-[11px] space-y-0.5">
                    <p className="font-bold text-[#1B63F3] flex items-center gap-1">
                      <FaPhoneAlt size={10} /> {order.delivery.phone}
                    </p>
                    <p className="text-slate-400 dark:text-slate-500 flex items-center gap-1">
                      <FaMapMarkerAlt size={10} className="text-orange-500" /> {order.delivery.location}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="font-black text-[#01c58e]">EGP {order.totalPrice.toFixed(2)}</TableCell>
                <TableCell>
                  <Chip 
                    size="sm" 
                    variant="flat" 
                    className="font-bold text-[10px] uppercase px-2"
                    color={order.status === "Cancelled" ? "danger" : order.status === "Pending" ? "warning" : "primary"}
                  >
                    {order.status}
                  </Chip>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-4 justify-center">
                    <FaEye 
                      className="text-slate-300 hover:text-[#1B63F3] cursor-pointer transition-colors" 
                      size={18} 
                      onClick={() => handleViewDetails(order)}
                    />
                    <Button size="sm" className="bg-[#1B63F3]/10 text-[#1B63F3] font-bold rounded-xl px-5 h-8">
                      Process
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* MODAL: ORDER DETAILS */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl" backdrop="blur" className="rounded-[30px] md:rounded-[40px] p-2 md:p-4 dark:bg-[#111c44] dark:text-white">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 pt-8 px-8">
                <h2 className="text-2xl md:text-3xl font-black text-[#1B254B] dark:text-white">
                  Order Details <span className="text-[#1B63F3]">#{selectedOrder?.id}</span>
                </h2>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Client Transaction Summary</p>
              </ModalHeader>
              <ModalBody className="px-4 md:px-8 pb-10 space-y-6 md:space-y-10 mt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 md:p-7 bg-[#F8FAFD] dark:bg-[#0b1437] rounded-[25px] md:rounded-[30px] border border-slate-100 dark:border-white/5">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-[#1B63F3] uppercase">Customer Info</p>
                    <p className="text-xl md:text-2xl font-black">{selectedOrder?.client.name}</p>
                    <p className="text-sm font-bold text-slate-500 flex items-center gap-2">
                      <FaPhoneAlt size={12} className="text-[#1B63F3]" /> {selectedOrder?.delivery.phone}
                    </p>
                  </div>
                  <div className="sm:text-right space-y-2">
                    <p className="text-[10px] font-black text-orange-500 uppercase">Delivery Location</p>
                    <div className="flex items-center sm:justify-end gap-1.5">
                       <FaMapMarkerAlt className="text-orange-500" size={14} />
                       <p className="text-sm font-bold">{selectedOrder?.delivery.location}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <p className="text-[12px] font-black uppercase text-slate-400 tracking-widest">Medicines Ordered</p>
                  <div className="space-y-4">
                    {selectedOrder?.medicines.map((med, i) => (
                      <div key={i} className="flex justify-between items-center pb-4 border-b border-slate-50 dark:border-white/5">
                        <div>
                          <p className="text-lg md:text-xl font-black">{med.name}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase">QTY: {med.qty}</p>
                        </div>
                        <p className="text-lg md:text-xl font-black text-[#01c58e]">EGP {med.price}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-6 border-t border-slate-100 dark:border-white/5">
                  <span className="text-[11px] md:text-[13px] font-black text-slate-400 uppercase tracking-widest">Total Amount</span>
                  <span className="text-3xl md:text-4xl font-black text-[#1B63F3]">EGP {selectedOrder?.totalPrice.toFixed(2)}</span>
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }) => (
  <div className="bg-white dark:bg-[#111c44] p-6 rounded-[35px] shadow-xl shadow-gray-200/30 dark:shadow-none border border-white dark:border-white/5 flex flex-col justify-between h-40 md:h-44 transition-transform active:scale-95 lg:hover:scale-[1.02]">
    <div className={`w-12 h-12 ${color} rounded-2xl flex justify-center items-center text-white shadow-lg`}>
      {React.cloneElement(icon, { size: 22 })}
    </div>
    <div className="mt-4">
      <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{label}</span>
      <div className="text-3xl font-black text-[#1B254B] dark:text-white">{value}</div>
    </div>
  </div>
);

export default OrdersPage;
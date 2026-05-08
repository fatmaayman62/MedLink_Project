import React, { useContext, useState } from 'react';
import {
    Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, 
    Pagination, Chip, Modal, ModalContent, ModalHeader, ModalBody, 
    ModalFooter, Button, useDisclosure
} from "@heroui/react";
import { AiOutlineDelete, AiOutlineEdit, AiOutlineEye } from 'react-icons/ai';
import { StockContext } from '../Contexts/StockContext';

export default function StaticMedicineTable() {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedMedicine, setSelectedMedicine] = useState(null);
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    
    const rowsPerPage = 5;
    const { data } = useContext(StockContext);

    const pages = Math.ceil(data.length / rowsPerPage);
    const currentMedicine = data.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);

    const handleViewDetails = (med) => {
        setSelectedMedicine(med);
        onOpen();
    };

    return (
        <div className="bg-white dark:bg-[#111c44] rounded-[30px] shadow-xl overflow-hidden border border-slate-100 dark:border-white/5">
            <Table 
                aria-label="Medicine Inventory Table"
                removeWrapper
                className="min-w-full"
                bottomContent={
                    pages > 1 && (
                        <div className="flex w-full justify-center p-4">
                            <Pagination
                                isCompact
                                showControls
                                color="primary"
                                page={currentPage}
                                total={pages}
                                onChange={(page) => setCurrentPage(page)}
                                className="font-bold"
                            />
                        </div>
                    )
                }
            >
                <TableHeader>
                    <TableColumn className="bg-transparent text-[10px] font-black uppercase tracking-widest py-5">Product Name</TableColumn>
                    <TableColumn className="bg-transparent text-[10px] font-black uppercase tracking-widest">Category</TableColumn>
                    <TableColumn className="bg-transparent text-[10px] font-black uppercase tracking-widest">Stock Level</TableColumn>
                    <TableColumn className="bg-transparent text-[10px] font-black uppercase tracking-widest">Unit Price</TableColumn>
                    <TableColumn className="bg-transparent text-[10px] font-black uppercase tracking-widest">Expiry</TableColumn>
                    <TableColumn className="bg-transparent text-[10px] font-black uppercase tracking-widest">Status</TableColumn>
                    <TableColumn className="bg-transparent text-[10px] font-black uppercase tracking-widest text-center">Actions</TableColumn>
                </TableHeader>
                <TableBody>
                    {currentMedicine.map((med, index) => (
                        <TableRow key={index} className="border-b border-slate-50 dark:border-white/5 hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                            <TableCell>
                                <span className="font-bold text-[#1B254B] dark:text-white capitalize">{med.Name}</span>
                            </TableCell>
                            <TableCell>
                                <Chip size="sm" variant="flat" className="font-bold uppercase text-[9px] bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                                    {med.Category}
                                </Chip>
                            </TableCell>
                            <TableCell>
                                <span className={`font-black ${med.Quantity < 10 ? 'text-red-500' : 'text-slate-600 dark:text-slate-400'}`}>
                                    {med.Quantity} Units
                                </span>
                            </TableCell>
                            <TableCell className="font-bold text-emerald-600">EGP {med.Price}</TableCell>
                            <TableCell className="text-xs font-medium text-slate-500">
                                {new Date(med.ExpiryDate).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                                <Chip 
                                    size="sm" 
                                    className="font-black text-[9px] uppercase"
                                    color={med.Quantity > 10 ? "success" : "danger"} 
                                    variant="dot"
                                >
                                    {med.Quantity > 10 ? "Optimal" : "Low Stock"}
                                </Chip>
                            </TableCell>
                            <TableCell>
                                <div className="flex justify-center gap-3">
                                    <button 
                                        onClick={() => handleViewDetails(med)}
                                        className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg text-slate-400 hover:text-[#1B63F3] transition-colors"
                                    >
                                        <AiOutlineEye size={18} />
                                    </button>
                                    <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg text-slate-400 hover:text-[#1B63F3] transition-colors">
                                        <AiOutlineEdit size={18} />
                                    </button>
                                    <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg text-slate-400 hover:text-red-500 transition-colors">
                                        <AiOutlineDelete size={18} />
                                    </button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {/* Medicine Details Modal */}
            <Modal 
                isOpen={isOpen} 
                onOpenChange={onOpenChange}
                backdrop="blur"
                classNames={{
                    base: "dark:bg-[#111c44] border border-white/10",
                    header: "border-b border-white/10",
                    footer: "border-t border-white/10",
                }}
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <h2 className="text-xl font-bold text-[#1B254B] dark:text-white">Medicine Details</h2>
                            </ModalHeader>
                            <ModalBody className="py-6">
                                {selectedMedicine && (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-400">Product Name</p>
                                                <p className="font-bold text-lg dark:text-white capitalize">{selectedMedicine.Name}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-400">Category</p>
                                                <Chip size="sm" color="primary" variant="flat">{selectedMedicine.Category}</Chip>
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-[10px] uppercase font-black text-slate-400">Description</p>
                                            <p className="text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/5 p-3 rounded-xl mt-1">
                                                {selectedMedicine.Description || "No description available."}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-3 gap-4 pt-2">
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-400">Price</p>
                                                <p className="font-bold text-emerald-600">EGP {selectedMedicine.Price}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-400">Quantity</p>
                                                <p className="font-bold dark:text-white">{selectedMedicine.Quantity} Units</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase font-black text-slate-400">Expiry</p>
                                                <p className="font-bold text-sm dark:text-white">
                                                    {new Date(selectedMedicine.ExpiryDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose} className="font-bold">
                                    Close
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}
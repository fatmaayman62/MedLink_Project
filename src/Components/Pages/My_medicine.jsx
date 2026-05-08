import React, { useContext, useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { IoMdTime, IoIosArrowDown } from "react-icons/io";
import { MdCategory, MdFactory } from "react-icons/md";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  Spinner,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Input,
} from "@heroui/react";

import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import {
  AddMedInProfile,
  ChangeStatus,
  DeleteMedicine,
  GetUserMedicine,
  SearchMedicine,
} from "../AllAPIS";
import { UserContextMain } from "../../ChooseUserPage/UserContext";

function My_medicine() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [current, setCurrent] = useState([]);
  const [past, setPast] = useState([]);
  const [loading, setLoading] = useState(true);

  // ===== MODAL STATES =====
  const { isOpen, onOpen, onClose } = useDisclosure();

  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [duration, setDuration] = useState("");
  const [loadingSearch, setLoadingSearch] = useState(false);
  const { userAuth } = useContext(UserContextMain);
  const userId = userAuth?.id;

  async function getMedicines(x) {
    try {
      setLoading(true);
      const response = await GetUserMedicine(x);

      setData(response || []);
      setCurrent((response || []).filter((m) => m.status === "active"));
      setPast((response || []).filter((m) => m.status !== "active"));
    } catch (err) {
      console.log(err);
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  // ===== SEARCH =====
  async function handleSearch(value) {
    setSearch(value);

    if (!value) {
      setSearchResults([]);
      return;
    }

    try {
      setLoadingSearch(true);

      const res = await SearchMedicine(value);

      setSearchResults(res || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingSearch(false);
    }
  }

  // ===== SELECT MEDICINE =====
  function selectMedicine(item) {
    setSelectedMedicine(item);
    setSearch(item.Name || item.name);
    setSearchResults([]);
  }

  // ===== ADD MEDICINE =====
  async function addMedicine(x) {
    let res = await AddMedInProfile(x);

    onClose();
    setSearch("");
    setSearchResults([]);
    setSelectedMedicine(null);
    setDuration("");

    getMedicines(userId);
  }

  async function changeStatus(x) {
    const response = await ChangeStatus(x);
    console.log("status", response);
    getMedicines(userId);
  }
  async function deleteMedicine(id, x) {
    const response = await DeleteMedicine(id, x);
    console.log("status", response);
    getMedicines(userId);
  }

  useEffect(() => {
    getMedicines(userId);
  }, []);

  // ORIGINAL ICONS PRESERVED
  const PillIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  );

  const AlertIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );

  const WarningIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m21.73 18-8-14-8 14h16z" /><path d="M12 9v4" /><path d="M12 17h.01" />
    </svg>
  );

  return (
    <div className="container mx-auto pt-28 pb-10 px-4 dark:text-white transition-colors">
      {/* ================= STATS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white dark:bg-[#1D293D] p-6 rounded-[2rem] flex justify-between items-center shadow-sm border border-gray-100 dark:border-gray-800">
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Active Medicines</p>
            <h2 className="text-3xl font-black mt-1">{current.length}</h2>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 text-purple-600 p-4 rounded-2xl">
            <PillIcon />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1D293D] p-6 rounded-[2rem] flex justify-between items-center shadow-sm border border-gray-100 dark:border-gray-800">
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Refills Due</p>
            <h2 className="text-3xl font-black mt-1">{past.length}</h2>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 text-green-600 p-4 rounded-2xl">
            <AlertIcon />
          </div>
        </div>

        <div className="bg-white dark:bg-[#1D293D] p-6 rounded-[2rem] flex justify-between items-center shadow-sm border border-gray-100 dark:border-gray-800">
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Warnings</p>
            <h2 className="text-3xl font-black mt-1">2</h2>
          </div>
          <div className="bg-red-50 dark:bg-red-900/20 text-red-600 p-4 rounded-2xl">
            <WarningIcon />
          </div>
        </div>
      </div>

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black tracking-tight">Current <span className="text-blue-600">Medicines</span></h2>

        <Button
          onPress={onOpen}
          className="bg-blue-600 text-white flex gap-2 px-6 h-12 rounded-2xl font-bold shadow-lg shadow-blue-500/20"
        >
          <FaPlus />
          Add Medicine
        </Button>
      </div>

      {/* ================= MODAL ================= */}
      <Modal isOpen={isOpen} onClose={onClose} backdrop="blur" className="dark:bg-[#1D293D] dark:text-white rounded-[2rem]">
        <ModalContent>
          <ModalHeader className="font-bold text-xl">Add Medicine</ModalHeader>

          <ModalBody className="relative space-y-4">
            {/* SEARCH INPUT */}
            <Input
              label="Medicine Name"
              placeholder="Search medicine..."
              labelPlacement="outside"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              classNames={{ inputWrapper: "rounded-xl h-12" }}
            />

            {/* DROPDOWN RESULTS */}
            {(searchResults.length > 0 || loadingSearch) && (
              <div className="absolute z-50 left-6 right-6 top-[72px] bg-white dark:bg-[#24344d] shadow-2xl rounded-2xl border border-gray-100 dark:border-gray-700 max-h-48 overflow-y-auto">
                {loadingSearch ? (
                  <div className="p-4 text-center"><Spinner size="sm" /></div>
                ) : (
                  searchResults.map((item, i) => (
                    <div
                      key={i}
                      onClick={() => selectMedicine(item)}
                      className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer border-b border-gray-50 dark:border-gray-700 last:border-none"
                    >
                      <p className="font-bold text-sm">{item.Name || item.name}</p>
                      <p className="text-[10px] text-gray-400 uppercase font-black">{item.Category || ""}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* SELECTED PREVIEW */}
            {selectedMedicine && (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20 text-sm">
                <p><b>Name:</b> {selectedMedicine.Name}</p>
                <p><b>Category:</b> {selectedMedicine.Category}</p>
              </div>
            )}

            {/* DURATION INPUT */}
            <Input
              type="number"
              label="Duration"
              labelPlacement="outside"
              placeholder="Duration days"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              classNames={{ inputWrapper: "rounded-xl h-12" }}
            />
          </ModalBody>

          <ModalFooter>
            <Button variant="light" onPress={onClose} className="font-bold">Cancel</Button>
            <Button
              className="bg-blue-600 text-white font-bold px-8 rounded-xl"
              onClick={() =>
                addMedicine({
                  medicine_id: selectedMedicine.medicine_id,
                  user_id: userId,
                  duration_days: duration,
                })
              }
            >
              Add
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* ================= LOADING ================= */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Spinner size="lg" />
          <p className="text-gray-400 text-sm font-bold animate-pulse uppercase tracking-widest">Loading Cabinet...</p>
        </div>
      )}

      {/* ================= EMPTY STATE ================= */}
      {!loading && current.length === 0 && (
        <div className="text-center text-gray-400 py-20 bg-white/50 dark:bg-[#1D293D]/50 rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-gray-800">
          <p className="text-lg font-bold">No medicines added yet 💤</p>
          <p className="text-sm">Click "Add Medicine" to start your schedule.</p>
        </div>
      )}

      {/* ================= CURRENT CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {current.map((item, i) => (
          <div
            key={i}
            className="bg-white dark:bg-[#1D293D] p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all duration-300 group"
          >
            {/* CARD HEADER */}
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center font-black text-white text-xl shadow-lg shadow-blue-500/20">
                  {item.Name?.charAt(0)}
                </div>

                <div>
                  <h3 className="font-black text-lg dark:text-white leading-tight">{item.Name}</h3>
                  <p className="text-[10px] text-blue-600 dark:text-blue-400 font-black uppercase tracking-widest">{item.Category}</p>
                </div>
              </div>

              <Dropdown>
                <DropdownTrigger>
                  <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <MoreVertical size={20} className="text-gray-400" />
                  </button>
                </DropdownTrigger>

                <DropdownMenu aria-label="Medicine Actions">
                  <DropdownItem
                    key="delete"
                    color="danger"
                    className="text-danger"
                    onClick={() =>
                      deleteMedicine(userId, {
                        medicine_id: item.MedicineId,
                        user_id: userId,
                      })
                    }
                    startContent={<Trash2 size={16} />}
                  >
                    Delete
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>

            {/* DETAILS SECTION */}
            <div className="space-y-3 mb-6">
              <p className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <MdFactory className="text-blue-500" /> {item.Manufacturer}
              </p>
              <p className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <MdCategory className="text-blue-500" /> {item.Category}
              </p>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                   <p className="text-[10px] font-bold text-gray-400 uppercase">Start</p>
                   <p className="text-xs font-black">{new Date(item.start_date).toLocaleDateString()}</p>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                   <p className="text-[10px] font-bold text-gray-400 uppercase">End</p>
                   <p className="text-xs font-black">{new Date(item.end_date).toLocaleDateString()}</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2 line-clamp-2 italic">"{item.Description}"</p>
            </div>

            {/* CARD FOOTER */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-50 dark:border-gray-800">
              <span
                onClick={() =>
                  changeStatus({
                    medicine_id: item.MedicineId,
                    user_id: userId,
                  })
                }
                className="cursor-pointer px-4 py-1.5 text-[10px] font-black uppercase tracking-widest bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 rounded-full"
              >
                {item.status}
              </span>
              <span className="text-xs font-bold text-gray-400">
                {item.duration_days} days
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ================= PAST SECTION ================= */}
      <div className="mt-12">
        <div
          onClick={() => setOpen(!open)}
          className="flex justify-between items-center bg-white dark:bg-[#1D293D] p-6 rounded-3xl cursor-pointer border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <span className="font-bold tracking-tight">Treatment History ({past.length})</span>
          <IoIosArrowDown className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </div>

        {open && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 animate-in slide-in-from-top-4 duration-300">
            {past.map((item, i) => (
              <div
                key={i}
                className="bg-white/60 dark:bg-[#1D293D]/60 p-6 rounded-[2rem] border border-dashed border-gray-200 dark:border-gray-700 opacity-80"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center font-bold text-gray-400">
                      {item.Name?.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{item.Name}</h3>
                      <p className="text-[10px] text-gray-400 uppercase font-bold">{item.Category}</p>
                    </div>
                  </div>

                  <Dropdown>
                    <DropdownTrigger>
                      <button className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800">
                        <MoreVertical size={18} className="text-gray-400" />
                      </button>
                    </DropdownTrigger>
                    <DropdownMenu>
                      <DropdownItem
                        key="delete"
                        color="danger"
                        startContent={<Trash2 size={16} />}
                        onClick={() =>
                          deleteMedicine(userId, {
                            medicine_id: item.MedicineId,
                            user_id: userId,
                          })
                        }
                      >
                        Delete
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>

                <p className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase mb-3">
                  <IoMdTime /> Started {new Date(item.start_date).toLocaleDateString()}
                </p>

                <span
                  onClick={() =>
                    changeStatus({
                      medicine_id: item.MedicineId,
                      user_id: userId,
                    })
                  }
                  className="inline-block cursor-pointer px-3 py-1 text-[10px] font-black uppercase tracking-tighter bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400 rounded-full"
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default My_medicine;
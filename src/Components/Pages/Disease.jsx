import { useContext, useEffect, useState } from "react";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Input,
  Spinner,
} from "@heroui/react";
import { BiPlus } from "react-icons/bi";
import { MoreVertical, Trash2, Activity, ShieldAlert, Thermometer } from "lucide-react";
import { CreateDisease, DeleteDisease, GetAllDisease } from "../AllAPIS";
import { UserContextMain } from "../../ChooseUserPage/UserContext";

function Disease() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");

  const { isOpen, onOpen, onClose } = useDisclosure();
  const { userAuth } = useContext(UserContextMain);
  const userId = userAuth?.id;

  async function getDiseases() {
    try {
      setLoading(true);
      const res = await GetAllDisease(userId);
      setData(res || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  async function addDisease(x) {
    const res = await CreateDisease(x);
    setName("");
    onClose();
    getDiseases();
  }

  async function deleteDisease(x) {
    const res = await DeleteDisease(x);
    getDiseases();
  }

  useEffect(() => {
    getDiseases();
  }, []);

  const total = data.length;

  const analysis = [
    {
      label: "Total Diseases",
      value: total,
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-900/30",
      icon: <Activity size={20} />,
    },
    {
      label: "Chronic Cases",
      value: data.filter((d) => d.Name?.toLowerCase() === "diabetes").length,
      color: "text-red-600",
      bg: "bg-red-100 dark:bg-red-900/30",
      icon: <ShieldAlert size={20} />,
    },
    {
      label: "Allergy Cases",
      value: data.filter((d) => d.Name?.toLowerCase() === "allergy").length,
      color: "text-yellow-600",
      bg: "bg-yellow-100 dark:bg-yellow-900/30",
      icon: <Thermometer size={20} />,
    },
  ];

  return (
    <div className="container mx-auto pt-28 pb-10 px-4 dark:text-white transition-all">
      {/* ================= ANALYSIS ================= */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {analysis.map((item, i) => (
          <div
            key={i}
            className="bg-white dark:bg-[#1D293D] p-6 rounded-[2rem] flex justify-between items-center shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow"
          >
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</p>
              <h2 className={`text-3xl font-black ${item.color}`}>
                {item.value}
              </h2>
            </div>

            <div className={`p-4 rounded-2xl ${item.bg} ${item.color}`}>
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-8 bg-gray-50/50 dark:bg-[#1D293D]/30 p-4 rounded-2xl">
        <h2 className="text-2xl font-black tracking-tight">My <span className="text-blue-600">Diseases</span></h2>

        <Button 
            onPress={onOpen} 
            className="bg-blue-600 text-white font-bold rounded-xl px-6 shadow-lg shadow-blue-500/20"
            startContent={<BiPlus size={20}/>}
        >
          Add Disease
        </Button>
      </div>

      {/* ================= MODAL ================= */}
      <Modal 
        isOpen={isOpen} 
        onClose={onClose} 
        backdrop="blur" 
        className="dark:bg-[#1D293D] dark:text-white rounded-[2rem]"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="font-bold text-xl">Add New Disease</ModalHeader>
              <ModalBody>
                <Input
                  label="Disease Name"
                  placeholder="e.g. Hypertension, Allergy"
                  labelPlacement="outside"
                  variant="bordered"
                  className="mt-2"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  classNames={{
                    inputWrapper: "rounded-xl"
                  }}
                />
              </ModalBody>
              <ModalFooter className="border-t border-gray-100 dark:border-gray-800 mt-4">
                <Button variant="light" className="font-bold" onPress={onClose}>
                  Cancel
                </Button>
                <Button
                  className="bg-blue-600 text-white font-bold px-8 rounded-xl"
                  onClick={() => addDisease({ user_id: userId, disease: name })}
                  isDisabled={!name.trim()}
                >
                  Save Disease
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* ================= LOADING ================= */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Spinner color="primary" size="lg" />
          <p className="text-gray-400 text-sm font-bold animate-pulse uppercase tracking-widest">Updating Health Records...</p>
        </div>
      )}

      {/* ================= EMPTY ================= */}
      {!loading && data.length === 0 && (
        <div className="text-center py-20 bg-gray-50/30 dark:bg-[#1D293D]/30 rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-gray-800">
           <div className="mb-4 text-gray-200 dark:text-gray-700 flex justify-center">
             <Activity size={64} />
           </div>
           <p className="text-gray-400 font-bold text-lg">No diseases recorded yet</p>
           <p className="text-gray-500 text-sm mt-1">Keep your profile updated for better medical assistance.</p>
        </div>
      )}

      {/* ================= LIST ================= */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item, i) => (
          <div
            key={i}
            className="bg-white dark:bg-[#1D293D] p-6 rounded-[2.5rem] shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/20 text-purple-600 flex items-center justify-center text-2xl shadow-inner">
                  🦠
                </div>

                <div>
                  <h3 className="font-black text-lg capitalize leading-tight">{item.Name}</h3>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter mt-1">
                    Record ID: {item.DiseaseId}
                  </p>
                </div>
              </div>

              <Dropdown>
                <DropdownTrigger>
                  <Button isIconOnly radius="full" variant="light" className="text-gray-400">
                    <MoreVertical size={20} />
                  </Button>
                </DropdownTrigger>

                <DropdownMenu aria-label="Disease Actions" variant="flat">
                  <DropdownItem
                    key="delete"
                    startContent={<Trash2 size={16} />}
                    className="text-danger"
                    color="danger"
                    onClick={() =>
                      deleteDisease({
                        user_id: userId,
                        disease_id: item.DiseaseId,
                      })
                    }
                  >
                    Delete Record
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Disease;
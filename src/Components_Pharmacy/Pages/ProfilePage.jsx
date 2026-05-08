import React, { useContext, useEffect, useState, useMemo, useCallback } from "react";
import {
  Button,
  Input,
  Switch,
  Avatar,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Card,
  CardBody,
  Progress,
  Badge,
  Spinner
} from "@heroui/react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  User, 
  Bell, 
  ShieldCheck, 
  ChevronRight,
  LogOut,
  HeartPulse,
  Activity,
  Camera,
  Edit3
} from "lucide-react";

import { UserContextMain } from "../../ChooseUserPage/UserContext";
import { GetUserMedicine, GetAllDisease } from "../../Components/AllAPIS";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();

  const { userInfo, userAuth } = useContext(UserContextMain);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [stats, setStats] = useState({ meds: 0, diseases: 0 });
  
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
  });
    const logOut = useCallback(() => {
    localStorage.clear();
    navigate('/');
  }, [navigate]);

  const [tempProfile, setTempProfile] = useState(profile);

  // 1. DYNAMIC DATA FETCHING
  useEffect(() => {
    const syncData = async () => {
      if (!userAuth?.id) return;
      
      setLoading(true);
      try {
        const [meds, diseases] = await Promise.all([
          GetUserMedicine(userAuth.id),
          GetAllDisease(userAuth.id)
        ]);

        setStats({
          meds: meds?.length || 0,
          diseases: diseases?.length || 0
        });

        const data = {
          name: userInfo?.Name || "",
          email: userInfo?.Email || "",
          phone: userInfo?.Phone || "",
          location: userInfo?.Location || "",
        };
        setProfile(data);
        setTempProfile(data);
      } catch (err) {
        console.error("Profile Sync Error:", err);
      } finally {
        setLoading(false);
      }
    };

    syncData();
  }, [userInfo, userAuth]);

  // 2. DYNAMIC HEALTH SCORE CALCULATION
  const profileStrength = useMemo(() => {
    const fields = [profile.name, profile.email, profile.phone, profile.location];
    const filled = fields.filter(f => f && f.length > 0).length;
    return (filled / fields.length) * 100;
  }, [profile]);

  const handleChange = (e) => {
    setTempProfile({ ...tempProfile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // Note: Add your Update API call here if needed
    setProfile(tempProfile);
    onClose();
  };

  if (loading && !profile.name) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Spinner size="lg" color="primary" label="Loading Profile..." />
      </div>
    );
  }

  return (
    <div className="transition-all">
      <div className="container mx-auto px-4 max-w-5xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: IDENTITY & QUICK ACTIONS */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="rounded-[2.5rem] border-none shadow-xl dark:bg-[#1D293D] overflow-hidden">
              <div className="pt-4 w-full" />
              <CardBody className="relative flex flex-col items-center pb-8">
                <div className="relative   mb-4">
                  <Badge
                    content={<Camera size={14} />}
                    color="primary"
                    shape="circle"
                    placement="bottom-right"
                    className="cursor-pointer border-4 border-white dark:border-[#1D293D] p-2 shadow-lg"
                  >
                    <Avatar
                      src={userInfo?.ProfileImagePath || ""}
                      className="w-32 h-32 text-3xl font-bold border-4 border-white dark:border-[#1D293D] shadow-2xl"
                      name={profile.name}
                    />
                  </Badge>
                </div>
                
                <h2 className="text-2xl font-black dark:text-white text-center mb-1">{profile.name}</h2>
                <span className="px-4 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest mb-6">
                  {userAuth?.role || 'Member'}
                </span>

                <div className="w-full space-y-3 px-4">
                  <Button 
                    onPress={onOpen}
                    className="w-full bg-blue-600 text-white font-black rounded-2xl h-12 shadow-lg shadow-blue-500/20"
                    startContent={<Edit3 size={18}/>}
                  >
                    Edit Profile
                  </Button>
                  <Button 
                    variant="flat" 
                    color="danger" 
                    className="w-full font-black rounded-2xl h-12"
                    startContent={<LogOut size={18}/>}
                    onClick={logOut}
                  >
                    Logout
                  </Button>
                </div>
              </CardBody>
            </Card>

            <Card className="rounded-[2.2rem] border-none shadow-sm dark:bg-[#1D293D]">
              <CardBody className="p-6 gap-4">
                <div className="flex justify-between items-end">
                  <p className="text-xs font-black uppercase tracking-wider text-gray-400">Profile Strength</p>
                  <p className="text-blue-600 font-black text-xl">{profileStrength}%</p>
                </div>
                <Progress 
                    aria-label="Profile Strength" 
                    value={profileStrength} 
                    color={profileStrength === 100 ? "success" : "primary"}
                    className="h-2"
                />
              </CardBody>
            </Card>
          </div>

          {/* RIGHT: LIVE DATA STRIP & DETAILS */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* DYNAMIC STATS */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <StatCard label="Medications" value={stats.meds} icon={<HeartPulse />} color="blue" />
              <StatCard label="Conditions" value={stats.diseases} icon={<Activity />} color="purple" />
              <StatCard label="Account" value={userAuth?.role} icon={<ShieldCheck />} color="orange" isSmall />
            </div>

            {/* DETAILED INFO */}
            <div className="space-y-4">
              <h3 className="text-lg font-black px-2 flex items-center gap-2">
                <User size={20} className="text-blue-600" />
                Personal Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <DetailTile label="Primary Email" value={profile.email} icon={Mail} />
                <DetailTile label="Contact Number" value={profile.phone} icon={Phone} />
                <DetailTile label="Home Location" value={profile.location} icon={MapPin} />
                <DetailTile label="Full Name" value={profile.name} icon={User} />
              </div>
            </div>

            {/* PREFERENCES */}
            <div className="space-y-4">
              <h3 className="text-lg font-black px-2 flex items-center gap-2">
                <Bell size={20} className="text-blue-600" />
                Settings & Alerts
              </h3>
              <Card className="rounded-[2.5rem] border-none shadow-sm dark:bg-[#1D293D] p-2">
                <CardBody>
                  <div className="flex justify-between items-center p-2">
                    <div className="flex gap-4 items-center">
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600">
                        <Bell size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">Push Notifications</p>
                        <p className="text-[11px] text-gray-400 font-medium">Daily reminders & health alerts</p>
                      </div>
                    </div>
                    <Switch isSelected={notifications} onValueChange={setNotifications} color="primary" />
                  </div>
                </CardBody>
              </Card>
            </div>

          </div>
        </div>

        {/* REUSABLE MODAL */}
        <Modal 
          isOpen={isOpen} 
          onClose={onClose} 
          backdrop="blur" 
          size="lg"
          classNames={{ base: "dark:bg-[#1D293D] rounded-[2.5rem]" }}
        >
          <ModalContent>
            <ModalHeader className="font-black text-2xl pt-8 px-8">Edit Details</ModalHeader>
            <ModalBody className="gap-6 px-8 pb-8">
              <Input label="Full Name" name="name" variant="bordered" labelPlacement="outside" value={tempProfile.name} onChange={handleChange} classNames={{inputWrapper: "rounded-xl h-12"}} />
              <Input label="Email Address" name="email" type="email" variant="bordered" labelPlacement="outside" value={tempProfile.email} onChange={handleChange} classNames={{inputWrapper: "rounded-xl h-12"}} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Phone" name="phone" variant="bordered" labelPlacement="outside" value={tempProfile.phone} onChange={handleChange} classNames={{inputWrapper: "rounded-xl h-12"}} />
                <Input label="Location" name="location" variant="bordered" labelPlacement="outside" value={tempProfile.location} onChange={handleChange} classNames={{inputWrapper: "rounded-xl h-12"}} />
              </div>
            </ModalBody>
            <ModalFooter className="px-8 pb-8 border-none">
              <Button variant="light" className="font-bold h-12 px-6" onPress={onClose}>Cancel</Button>
              <Button className="bg-blue-600 text-white font-black px-10 rounded-2xl h-12 shadow-lg shadow-blue-500/20" onPress={handleSave}>
                Save Changes
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

      </div>
    </div>
  );
}

// COMPONENTS
const DetailTile = ({ label, value, icon: Icon }) => (
  <div className="bg-white dark:bg-[#1D293D] p-5 rounded-[2.2rem] flex items-center gap-4 shadow-sm border border-gray-100/50 dark:border-gray-800 transition-all hover:scale-[1.02]">
    <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/10 flex items-center justify-center text-blue-600">
      <Icon size={20} />
    </div>
    <div className="overflow-hidden">
      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">{label}</p>
      <p className="text-sm font-bold truncate dark:text-white capitalize">{value || "---"}</p>
    </div>
  </div>
);

const StatCard = ({ label, value, icon, color, isSmall }) => {
  const themes = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20",
    purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20"
  };
  return (
    <div className="bg-white dark:bg-[#1D293D] p-5 rounded-[2.5rem] shadow-sm border border-gray-100/50 dark:border-gray-800 flex flex-col items-center text-center">
      <div className={`p-3 rounded-2xl mb-3 ${themes[color]}`}>
        {React.cloneElement(icon, { size: 22 })}
      </div>
      <p className={`${isSmall ? 'text-sm' : 'text-3xl'} font-black dark:text-white capitalize`}>{value}</p>
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{label}</p>
    </div>
  );
};
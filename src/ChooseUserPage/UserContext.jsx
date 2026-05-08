import React, { createContext, useEffect, useState } from "react";
import { GetUserInfo } from "../Components/AllAPIS";

export const UserContextMain = createContext();

function UserContextMainProvider({ children }) { 
let [mode, setMode] = useState(localStorage.getItem("mode") || "dark");
let [userAuth, setUserAuth] = useState(JSON.parse(localStorage.getItem("userAuth")) || null);
let [userInfo, setUserInfo] = useState();
let [reviewsPharmacy, setReviewsPharmacy] = useState([]);

function changeMode() {
  const newMode = mode === "dark" ? "light" : "dark";
  setMode(newMode);
  localStorage.setItem("mode", newMode);
}

async function getInfoData() {
  let res=await GetUserInfo(userAuth.role,userAuth.id);
  console.log(res)
  if(userAuth.role=='pharmacy'){
    setUserInfo(res.pharmacy);
    setReviewsPharmacy(res.comments);
  }else{
    setUserInfo(res);
  }
}

useEffect(()=>{
   getInfoData();
},[])
 

  return (
    <UserContextMain.Provider value={{mode,reviewsPharmacy, setMode,changeMode,userAuth,userInfo,setUserAuth}}>
      {children}
    </UserContextMain.Provider>
  );
}

export default UserContextMainProvider;

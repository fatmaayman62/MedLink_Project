import React, { useContext } from "react";
import { UserContextMain } from "../../ChooseUserPage/UserContext";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";

const Notification_Pharmacy = () => {
  const { mode } = useContext(UserContextMain);
  
  // Your Review Data
  const reviewsPharmacy = [
    { "Id": 12, "Comm": "fatma", "User_id": 33, "user_name": "fatma's pharmacy" },
    { "Id": 11, "Comm": "bata", "User_id": 2, "user_name": "Sara Ali" },
    { "Id": 10, "Comm": "bata", "User_id": 2, "user_name": "Sara Ali" },
    { "Id": 6, "Comm": "my comment", "User_id": 2, "user_name": "Sara Ali" },
    { "Id": 3, "Comm": "welcome abdo", "User_id": 2, "user_name": "Sara Ali" },
    { "Id": 2, "Comm": "hello world", "User_id": 2, "user_name": "Sara Ali" }
  ];

  const isLight = mode === "light";
  
  const bgMain = isLight ? "bg-[#F8FAFC]" : "bg-[#0D1117]";
  const cardBg = isLight ? "bg-white border-slate-100 shadow-sm" : "bg-[#1C2128] border-slate-800 shadow-none";
  const textColor = isLight ? "text-slate-900" : "text-white";
  const mutedText = isLight ? "text-slate-500" : "text-slate-400";

  return (
    <div className={`min-h-screen py-10 px-4 sm:px-6 transition-colors duration-300 ${bgMain}`}>
      <div className="max-w-2xl mx-auto">
        
        {/* Header - Simple and Clean */}
        <div className="flex items-center gap-4 mb-10 border-l-4 border-[#1B63F3] pl-4">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-[#1B63F3]">
            <IoChatbubbleEllipsesOutline size={28} />
          </div>
          <div>
            <h1 className={`text-2xl font-bold tracking-tight ${textColor}`}>Review Feed</h1>
            <p className={`text-xs font-medium uppercase tracking-widest ${mutedText}`}>Latest Activity</p>
          </div>
        </div>

        {/* Notification List */}
        <div className="space-y-3">
          {reviewsPharmacy.map((review) => (
            <div 
              key={review.Id} 
              className={`flex items-start gap-4 p-4 rounded-2xl border transition-all ${cardBg}`}
            >
              {/* Profile Initial Badge */}
              <div className="shrink-0">
                <div className="w-11 h-11 bg-gradient-to-tr from-[#1B63F3] to-blue-400 text-white rounded-full flex items-center justify-center font-bold text-base shadow-sm">
                  {review.user_name?.charAt(0).toUpperCase()}
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className={`text-sm font-bold truncate ${textColor}`}>
                    {review.user_name}
                  </p>
                  <span className="text-[10px] font-bold text-[#1B63F3] bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-md">
                    NEW
                  </span>
                </div>
                
                <p className={`text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                  {review.Comm}
                </p>
                
                <div className="mt-2 flex items-center gap-1.5">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                   <span className={`text-[10px] font-semibold uppercase tracking-tighter ${mutedText}`}>
                     User ID: {review.User_id}
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* End of list indicator */}
        <div className="mt-12 text-center">
          <p className={`text-[11px] font-bold uppercase tracking-[0.2em] opacity-40 ${mutedText}`}>
            End of notifications
          </p>
        </div>
      </div>
    </div>
  );
};

export default Notification_Pharmacy;
import React, { useState, useEffect } from 'react';

interface SOSViewProps {
  onCancel: () => void;
}

const SOSView: React.FC<SOSViewProps> = ({ onCancel }) => {
  const [countdown, setCountdown] = useState(5);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (isActive) return;

    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsActive(true);
    }
  }, [countdown, isActive]);

  return (
    <div className={`h-full flex flex-col items-center justify-between p-8 transition-colors duration-500 ease-in-out font-sans ${isActive ? 'bg-[#ff3b30]' : 'bg-white'}`}>
       
       <div className="mt-16 text-center space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
           <h1 className={`text-4xl font-black tracking-tight ${isActive ? 'text-white' : 'text-slate-900'}`}>
               SOS Signal
           </h1>
           <p className={`text-base font-semibold leading-relaxed max-w-[280px] mx-auto ${isActive ? 'text-white' : 'text-slate-900'}`}>
               {isActive ? "Notifying all followers..." : "Phone Tracker will notify all your friends who are tracking you."}
           </p>
       </div>

       <div className="relative flex items-center justify-center flex-1 w-full">
           {isActive ? (
               // Active State - Pulse Animation
               <div className="relative animate-in zoom-in duration-300">
                   {/* Outer Ripples */}
                   <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-40 duration-[2000ms]"></div>
                   <div className="absolute inset-[-30px] bg-white rounded-full opacity-20 animate-pulse"></div>
                   
                   {/* Center Circle */}
                   <div className="w-56 h-56 bg-white rounded-full flex items-center justify-center shadow-2xl relative z-10">
                       <span className="text-[#ff3b30] text-6xl font-black tracking-widest">SOS</span>
                   </div>
               </div>
           ) : (
               // Countdown State
               <div className="relative flex items-center justify-center">
                   {/* Big Red Circle */}
                   <div className="w-56 h-56 bg-[#ff3b30] rounded-full flex items-center justify-center shadow-2xl shadow-red-200 transform transition-all duration-1000 ease-linear animate-in zoom-in">
                       <span className="text-white text-8xl font-black italic relative left-[-2px]">
                           {countdown}
                       </span>
                   </div>
               </div>
           )}
       </div>

       <div className="w-full mb-6">
           <button 
                onClick={onCancel}
                className={`w-full h-[60px] rounded-[77px] font-bold text-lg active:scale-95 transition-all duration-300 ${isActive ? 'bg-white text-[#ff3b30] hover:bg-gray-50' : 'bg-red-100 text-red-500 hover:bg-red-200'}`}
           >
               Cancel
           </button>
       </div>

    </div>
  );
};

export default SOSView;
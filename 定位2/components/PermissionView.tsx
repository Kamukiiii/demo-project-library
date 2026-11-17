import React from 'react';
import { ArrowLeft, Bell, MapPin, Battery, ChevronRight, Check, Shield } from 'lucide-react';

interface PermissionViewProps {
  onBack: () => void;
}

const PermissionView: React.FC<PermissionViewProps> = ({ onBack }) => {
  return (
    <div className="h-full flex flex-col relative bg-[#fdf4ff] font-sans">
      
      {/* Header */}
      <div className="px-4 py-4 flex items-center gap-3 z-20">
         <button 
          onClick={onBack}
          className="w-10 h-10 -ml-2 hover:bg-white/50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[22px] font-normal text-slate-900">Permission</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-24 no-scrollbar">
         
         <div className="mb-6 mt-2">
             <div className="w-12 h-12 bg-blue-100 rounded-[16px] flex items-center justify-center mb-4 text-blue-600 shadow-sm rotate-3 border-2 border-white">
                <Shield size={24} strokeWidth={2.5} />
             </div>
             <h2 className="text-[24px] font-bold text-slate-900 mb-2 leading-tight">Necessary<br/>Permissions</h2>
             <p className="text-[14px] text-slate-500 leading-normal">
                 Enable these permissions to ensure the app works perfectly in the background and keeps you safe.
             </p>
         </div>

         <div className="space-y-3">
             {/* Notification */}
             <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-sm border border-slate-50 hover:border-blue-100 transition-all cursor-pointer group active:scale-[0.99]">
                 <div className="w-10 h-10 rounded-[12px] bg-indigo-50 text-indigo-500 flex items-center justify-center shrink-0 border border-indigo-100 group-hover:scale-105 transition-transform">
                     <Bell size={20} className="fill-current" />
                 </div>
                 <div className="flex-1">
                     <h3 className="font-bold text-slate-800 text-[16px]">Notification</h3>
                     <p className="text-[12px] text-slate-400 font-medium mt-0.5 leading-snug">
                         Receive alerts for SOS signals and location updates.
                     </p>
                 </div>
                 <ChevronRight size={20} className="text-slate-300 group-hover:text-indigo-400 transition-colors" />
             </div>

             {/* Location - While Using */}
             <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-sm border border-slate-50 hover:border-blue-100 transition-all">
                 <div className="w-10 h-10 rounded-[12px] bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 border border-blue-100">
                     <MapPin size={20} className="fill-current" />
                 </div>
                 <div className="flex-1">
                     <h3 className="font-bold text-slate-800 text-[16px]">Precise Location</h3>
                     <p className="text-[12px] text-slate-400 font-medium mt-0.5 leading-snug">
                         Set to "Allow while using" to display on map.
                     </p>
                 </div>
                 <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                     <Check size={14} strokeWidth={4} />
                 </div>
             </div>

             {/* Location - Always */}
             <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-sm border border-slate-50 hover:border-blue-100 transition-all cursor-pointer group active:scale-[0.99]">
                 <div className="w-10 h-10 rounded-[12px] bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 border border-blue-100 group-hover:scale-105 transition-transform">
                     <MapPin size={20} className="fill-current" />
                 </div>
                 <div className="flex-1">
                     <h3 className="font-bold text-slate-800 text-[16px]">Background Location</h3>
                     <p className="text-[12px] text-slate-400 font-medium mt-0.5 leading-snug">
                         Set to "Allow all the time" for real-time safety.
                     </p>
                 </div>
                 <ChevronRight size={20} className="text-slate-300 group-hover:text-blue-400 transition-colors" />
             </div>

             {/* Battery Optimization */}
             <div className="bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-sm border border-slate-50 hover:border-blue-100 transition-all cursor-pointer group active:scale-[0.99]">
                 <div className="w-10 h-10 rounded-[12px] bg-orange-50 text-orange-500 flex items-center justify-center shrink-0 border border-orange-100 group-hover:scale-105 transition-transform">
                     <Battery size={20} className="fill-current" />
                 </div>
                 <div className="flex-1">
                     <h3 className="font-bold text-slate-800 text-[16px]">Ignore Battery Opt.</h3>
                     <p className="text-[12px] text-slate-400 font-medium mt-0.5 leading-snug">
                         Prevent system from stopping the tracker.
                     </p>
                 </div>
                 <ChevronRight size={20} className="text-slate-300 group-hover:text-orange-400 transition-colors" />
             </div>

         </div>

      </div>

      {/* Bottom Fixed Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent pt-8">
          <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90 text-white font-medium py-3 rounded-full text-[16px] shadow-lg shadow-blue-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
              Go to Settings
          </button>
      </div>

    </div>
  );
};

export default PermissionView;
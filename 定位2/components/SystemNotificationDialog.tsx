
import React from 'react';
import { Bell } from 'lucide-react';

interface SystemNotificationDialogProps {
  isOpen: boolean;
  onAllow: () => void;
  onDeny: () => void;
}

const SystemNotificationDialog: React.FC<SystemNotificationDialogProps> = ({ isOpen, onAllow, onDeny }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-8">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 animate-in fade-in duration-200"></div>

      {/* System Dialog Card */}
      <div className="bg-[#f0f0f0] w-full max-w-[320px] rounded-2xl shadow-lg relative z-10 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col items-center pt-8">
        
        {/* Icon */}
        <div className="mb-4 text-blue-500">
           <Bell size={24} fill="currentColor" />
        </div>

        {/* Title */}
        <h2 className="text-lg font-medium text-slate-900 text-center px-6 leading-snug mb-2">
            Allow <span className="font-bold">CyanLocate</span> to send you notifications?
        </h2>

        {/* Action Buttons (Stacked or Side-by-Side depending on OS version, mimicking Android 13+) */}
        <div className="w-full mt-6 flex flex-col gap-3 px-6 pb-6">
            <button 
                onClick={onAllow}
                className="w-full h-[50px] rounded-[77px] flex items-center justify-center bg-blue-500 text-white font-bold text-base active:scale-[0.98] transition-transform"
            >
                Allow
            </button>
            <button 
                onClick={onDeny}
                className="w-full h-[50px] rounded-[77px] flex items-center justify-center bg-slate-100 text-slate-800 font-bold text-base active:scale-[0.98] transition-transform hover:bg-slate-200"
            >
                Don't allow
            </button>
        </div>
      </div>
    </div>
  );
};

export default SystemNotificationDialog;

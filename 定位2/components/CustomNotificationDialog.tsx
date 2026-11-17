
import React from 'react';
import { X, Bell, Zap } from 'lucide-react';

interface CustomNotificationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onEnable: () => void;
}

const CustomNotificationDialog: React.FC<CustomNotificationDialogProps> = ({ isOpen, onClose, onEnable }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[60] flex items-center justify-center p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Dialog Content */}
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col p-6 text-center">
        
        {/* Close Button */}
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 transition-colors"
        >
            <X size={24} />
        </button>

        {/* Illustration */}
        <div className="flex justify-center mb-6 mt-4">
             <div className="relative">
                 {/* Decorative Blobs */}
                 <div className="absolute -inset-4 bg-cyan-100 rounded-full blur-xl opacity-60 animate-pulse"></div>
                 
                 {/* Icon Composition */}
                 <div className="relative w-24 h-24">
                     <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-blue-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center">
                         <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <Bell size={40} className="text-white fill-white" />
                         </div>
                     </div>
                     {/* Floating Element */}
                     <div className="absolute -top-1 -right-1 w-9 h-9 bg-yellow-400 rounded-full border-4 border-white flex items-center justify-center shadow-lg animate-bounce">
                         <Zap size={14} className="text-white fill-white" />
                     </div>
                 </div>
             </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-black text-slate-900 leading-tight mb-3">
            Don't Miss Out!
        </h2>
        
        <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8 px-2">
            Get instant alerts when your friends arrive at home, school, or work. Turn on notifications to stay connected.
        </p>

        {/* Button */}
        <button 
            onClick={onEnable}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold h-[50px] rounded-[77px] active:scale-[0.98] transition-all text-lg flex items-center justify-center"
        >
            Enable Notifications
        </button>

        <button 
            onClick={onClose}
            className="mt-4 text-xs font-bold text-slate-400 hover:text-slate-600"
        >
            Maybe Later
        </button>

      </div>
    </div>
  );
};

export default CustomNotificationDialog;

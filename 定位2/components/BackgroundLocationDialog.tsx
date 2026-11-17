
import React from 'react';
import { X, MapPin, Clock, ShieldCheck } from 'lucide-react';

interface BackgroundLocationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onGrant: () => void;
}

const BackgroundLocationDialog: React.FC<BackgroundLocationDialogProps> = ({ isOpen, onClose, onGrant }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-6">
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
                 <div className="absolute -inset-4 bg-blue-100 rounded-full blur-xl opacity-50 animate-pulse"></div>
                 
                 {/* Icon Composition */}
                 <div className="relative w-24 h-24">
                     <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center">
                         <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <MapPin size={40} className="text-white fill-white" />
                         </div>
                     </div>
                     {/* Floating Badge representing 'Always' */}
                     <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full border-2 border-blue-100 flex items-center justify-center shadow-lg transform rotate-6">
                         <Clock size={20} className="text-blue-600" />
                     </div>
                 </div>
             </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-black text-slate-900 leading-tight mb-4">
            Change Location Permission to <span className="text-blue-600">"Allow all the time"</span>
        </h2>

        {/* Instructions */}
        <div className="text-left space-y-4 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="text-blue-500 mt-0.5 shrink-0" />
                <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                    To enable Real-time Tracking and Geo-Fence alerts even when the app is closed, you must update settings.
                </p>
            </div>
            <div className="w-full h-px bg-slate-200"></div>
            <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 mt-0.5 shrink-0">1</div>
                <p className="text-xs font-medium text-slate-500">
                    Tap <span className="font-bold text-slate-800">"Change Settings"</span> below.
                </p>
            </div>
            <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 mt-0.5 shrink-0">2</div>
                <p className="text-xs font-medium text-slate-500">
                    Select <span className="font-bold text-slate-800">"Location"</span> permission.
                </p>
            </div>
            <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600 mt-0.5 shrink-0">3</div>
                <p className="text-xs font-medium text-slate-500">
                    Choose <span className="font-bold text-blue-600">"Allow all the time"</span>.
                </p>
            </div>
        </div>

        {/* Button */}
        <button 
            onClick={onGrant}
            className="w-full bg-gradient-to-br from-blue-600 to-cyan-500 hover:opacity-90 text-white font-bold h-[50px] rounded-[77px] active:scale-[0.98] transition-all text-lg flex items-center justify-center"
        >
            Change Settings
        </button>

      </div>
    </div>
  );
};

export default BackgroundLocationDialog;

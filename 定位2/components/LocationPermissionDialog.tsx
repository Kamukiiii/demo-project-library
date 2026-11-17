
import React from 'react';
import { X, MapPin, Navigation } from 'lucide-react';

interface LocationPermissionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onGrant: () => void;
}

const LocationPermissionDialog: React.FC<LocationPermissionDialogProps> = ({ isOpen, onClose, onGrant }) => {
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
                 
                 {/* Icon Composition to mimic the cute map character */}
                 <div className="relative w-24 h-24">
                     <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center transform -rotate-6">
                         <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <MapPin size={40} className="text-white fill-white" />
                         </div>
                     </div>
                     {/* Floating Element */}
                     <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-xl border-4 border-white flex items-center justify-center shadow-lg transform rotate-12 text-cyan-500">
                         <Navigation size={20} className="fill-cyan-500" />
                     </div>
                 </div>
             </div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-black text-slate-900 leading-tight mb-4">
            Enable <span className="text-blue-600">Precise Location</span>
        </h2>

        {/* Bullet Points */}
        <div className="text-left space-y-4 mb-8">
            <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0"></div>
                <p className="text-sm font-semibold text-slate-600 leading-relaxed">
                    Turn on Precise Location for more accurate tracking and better feature performance.
                </p>
            </div>
            <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0"></div>
                <p className="text-sm font-semibold text-slate-600 leading-relaxed">
                    Open <span className="font-bold text-slate-800">"Permissions"</span> → <span className="font-bold text-slate-800">"Location"</span> → Enable <span className="font-bold text-blue-600">"Precise Location"</span>
                </p>
            </div>
        </div>

        {/* Button */}
        <button 
            onClick={onGrant}
            className="w-full bg-gradient-to-br from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold h-[50px] rounded-[77px] active:scale-[0.98] transition-all text-lg flex items-center justify-center"
        >
            Enable Now
        </button>

      </div>
    </div>
  );
};

export default LocationPermissionDialog;

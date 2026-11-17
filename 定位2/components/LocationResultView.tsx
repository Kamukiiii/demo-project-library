import React from 'react';
import { ArrowLeft, MapPin, Signal, Globe, Target, Share2, HelpCircle } from 'lucide-react';

interface LocationResultViewProps {
  phoneNumber: string;
  onBack: () => void;
  onShare: () => void;
  onHelp: () => void;
}

const LocationResultView: React.FC<LocationResultViewProps> = ({ 
  phoneNumber, 
  onBack, 
  onShare,
  onHelp
}) => {
  // Extract last 4 digits for display
  const last4Digits = phoneNumber.slice(-4);
  const maskedNumber = phoneNumber.slice(0, -4) + 'XXXX';

  return (
    <div className="h-full flex flex-col relative bg-white font-sans">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 pt-6 z-20 flex justify-between">
        <button 
          onClick={onBack}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform shadow-sm"
        >
          <ArrowLeft size={24} />
        </button>
        
        <div className="flex gap-2">
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </button>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform shadow-sm">
            <Target size={20} />
          </button>
        </div>
      </div>

      {/* Map Background */}
      <div 
        className="h-[55%] relative"
        style={{
          backgroundImage: 'url(/asset/地图1%201.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Location Pin */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-r from-[#9333EA] to-[#F06393] rounded-full flex items-center justify-center shadow-lg">
              <MapPin size={28} className="text-white" />
            </div>
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-[#9333EA] to-[#F06393] rotate-45"></div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 -mt-6 bg-white rounded-t-[2rem] relative z-10 px-6 pt-6 flex flex-col">
        
        {/* Info Items */}
        <div className="space-y-4 mb-6">
          {/* Carrier */}
          <div className="flex items-center gap-3">
            <Signal size={18} className="text-slate-400" />
            <span className="text-sm text-slate-700">
              <span className="font-semibold">Carrier:</span>Unknown
            </span>
          </div>

          {/* Country */}
          <div className="flex items-center gap-3">
            <Globe size={18} className="text-slate-400" />
            <span className="text-sm text-slate-700">
              <span className="font-semibold">Country:</span>US
            </span>
          </div>

          {/* Accuracy */}
          <div className="flex items-center gap-3">
            <Target size={18} className="text-slate-400" />
            <span className="text-sm text-slate-700">
              <span className="font-semibold">Accuracy:</span>88%
            </span>
          </div>
        </div>

        {/* Invitation Code Info */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <p className="text-xs text-slate-600 leading-relaxed">
            Invitation code for {phoneNumber} is eu5nu5, for 100% accuracy tracking,please ask {phoneNumber} to download Phone Tracker app on his/her mobile
          </p>
        </div>

        {/* Share Button */}
        <button 
          onClick={onShare}
          className="w-full h-[52px] bg-gradient-to-r from-[#9333EA] to-[#F06393] text-white font-semibold text-base mb-4 transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
          style={{ borderRadius: 77 }}
        >
          Share
        </button>

        {/* How to use */}
        <button 
          onClick={onHelp}
          className="flex items-center justify-center gap-2 text-slate-600"
        >
          <HelpCircle size={16} />
          <span className="text-sm font-medium">How to use?</span>
        </button>

      </div>
    </div>
  );
};

export default LocationResultView;

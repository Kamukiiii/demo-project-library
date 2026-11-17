import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, MapPin } from 'lucide-react';

interface NumberSearchingViewProps {
  phoneNumber: string;
  onBack: () => void;
  onComplete: () => void;
}

const NumberSearchingView: React.FC<NumberSearchingViewProps> = ({ phoneNumber, onBack, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    // Simulate searching progress over 2.5 seconds
    const duration = 2500;
    const interval = 50;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
        setIsVerified(true);
        
        // Wait 1.5 seconds after verified before completing
        setTimeout(() => {
          onComplete();
        }, 1500);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="h-full flex flex-col relative bg-slate-100 font-sans overflow-hidden">
      {/* Full screen map background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/asset/地图1 1.png" 
          alt="Map Background" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Header with back button */}
      <div className="relative z-10 px-4 py-4">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center text-slate-800 bg-white/80 backdrop-blur-sm rounded-full active:scale-95 transition-transform shadow-sm"
        >
          <ArrowLeft size={24} />
        </button>
      </div>

      {/* Status Card */}
      <div className="relative z-10 px-6 mt-4">
        <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-5 shadow-2xl border border-white/10">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-white text-xl font-bold tracking-wider mb-1">
              {phoneNumber}
            </h2>
            
            <div className="flex items-center gap-2 mb-4 h-6">
              {isVerified ? (
                <>
                  <CheckCircle2 size={18} className="text-green-400" />
                  <span className="text-green-400 font-semibold text-sm">Verified location</span>
                </>
              ) : (
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9333EA] to-[#F06393] font-semibold text-sm animate-pulse">
                  Searching location...
                </span>
              )}
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#9333EA] to-[#F06393] rounded-full transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Center Map Pin with Pulse Animation */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="relative">
          {/* Pulse rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-[#9333EA]/20 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-[#9333EA]/40 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" style={{ animationDelay: '500ms' }}></div>
          </div>
          
          {/* Main Pin */}
          <div className="relative z-10 w-12 h-12 bg-gradient-to-br from-[#9333EA] to-[#F06393] rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <MapPin size={24} className="text-white" fill="currentColor" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NumberSearchingView;

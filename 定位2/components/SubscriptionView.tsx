
import React, { useState, useEffect } from 'react';
import { X, Check, Phone, ArrowRight } from 'lucide-react';

interface SubscriptionViewProps {
  onClose: () => void;
  onSuccess?: () => void;
}

const SubscriptionView: React.FC<SubscriptionViewProps> = ({ onClose, onSuccess }) => {
  const [selectedPlan, setSelectedPlan] = useState<'trial' | 'yearly'>('trial');
  const [showCloseButton, setShowCloseButton] = useState(false);

  // Delay the appearance of the close button
  useEffect(() => {
    const timer = setTimeout(() => {
        setShowCloseButton(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
      // Simulate success if onSuccess is provided (Debug mode logic)
      if (onSuccess) {
          onSuccess();
      } else {
          onClose();
      }
  };

  return (
    <div className="h-full flex flex-col relative bg-white font-sans overflow-hidden animate-in slide-in-from-bottom-full duration-500">
        {/* Background Map & Visuals */}
        <div className="h-[45%] relative bg-[#fdf4ff] overflow-hidden">
             {/* Abstract Map Pattern */}
            <div className="absolute inset-0 opacity-30" style={{
                backgroundImage: 'repeating-linear-gradient(45deg, #e9d5ff 0, #e9d5ff 1px, transparent 0, transparent 50%)',
                backgroundSize: '20px 20px'
            }}></div>
            
            {/* Map Paths (Decorative SVGs) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
               <path d="M-100 100 Q 150 50 200 150 T 500 300" fill="none" stroke="#d8b4fe" strokeWidth="40" className="opacity-50" />
               <path d="M0 50 Q 100 250 300 200" fill="none" stroke="#fff" strokeWidth="25" />
               {/* The "Path" to the user */}
               <path d="M50 80 Q 80 250 280 220" fill="none" stroke="#c084fc" strokeWidth="6" strokeDasharray="10 5" />
            </svg>

            {/* Close Button - Delayed Appearance */}
            {showCloseButton && (
                <button 
                    onClick={onClose} 
                    className="absolute top-6 left-6 z-20 p-2 bg-white/50 hover:bg-white rounded-full transition-colors text-slate-500 animate-in fade-in duration-500"
                >
                    <X size={24} />
                </button>
            )}

            {/* Notification Card */}
            <div className="absolute top-20 left-6 bg-white rounded-2xl p-3 pr-6 shadow-xl shadow-blue-100 flex items-center gap-3 animate-in slide-in-from-left-10 fade-in duration-700">
                <div className="w-10 h-10 rounded-full bg-[#4ade80] flex items-center justify-center text-white shadow-lg shadow-green-200">
                    <Phone size={24} className="fill-white" />
                </div>
                <div>
                    <h3 className="font-bold text-slate-800 text-sm">Savannah</h3>
                    <p className="font-bold text-slate-800 text-sm tracking-wider">+1 201 555 XXXX</p>
                </div>
            </div>

            {/* Avatar Pin */}
            <div className="absolute bottom-16 right-10 z-10">
                <div className="relative group cursor-pointer hover:scale-105 transition-transform">
                    <div className="w-24 h-24 rounded-full p-1.5 bg-white shadow-2xl shadow-blue-200">
                         {/* Placeholder Avatar */}
                        <div className="w-full h-full rounded-full bg-slate-200 overflow-hidden relative">
                             <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="User" className="w-full h-full object-cover" />
                        </div>
                    </div>
                    {/* Status Dot */}
                    <div className="absolute bottom-1 right-1 w-8 h-8 bg-[#4ade80] rounded-full border-[3px] border-white flex items-center justify-center shadow-sm">
                        <Check size={24} className="text-white stroke-[4]" />
                    </div>
                    {/* Pulse Effect */}
                     <div className="absolute inset-0 rounded-full border-2 border-blue-400 animate-ping opacity-20"></div>
                </div>
            </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 -mt-10 bg-white rounded-t-[2.5rem] relative z-10 px-6 pt-10 pb-6 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
            
            <h1 className="text-2xl font-extrabold text-center text-slate-900 mb-6 leading-tight">
                Get Real-time Location<br/>of your Loved Ones
            </h1>

            {/* Features List */}
            <div className="space-y-3 mb-8 pl-2">
                {[
                    'Phone number location',
                    'Unlock 30 days of location history',
                    'Unlimited places and trackers',
                    'Completely Ad-Free'
                ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                            <Check size={20} className="text-white stroke-[4]" />
                        </div>
                        <span className="text-slate-700 font-bold text-sm">{feature}</span>
                    </div>
                ))}
            </div>

            {/* Subscription Options */}
            <div className="space-y-4 mb-6">
                {/* Trial Option */}
                <div 
                    onClick={() => setSelectedPlan('trial')}
                    className={`relative rounded-[18px] p-4 border-2 transition-all cursor-pointer flex items-center justify-between ${selectedPlan === 'trial' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:border-blue-200'}`}
                >
                    {/* Popular Badge */}
                    <div className="absolute -top-3 right-4 bg-[#fbbf24] text-white text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm">
                        POPULAR
                    </div>

                    <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${selectedPlan === 'trial' ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                            {selectedPlan === 'trial' && <Check size={20} className="text-white" />}
                        </div>
                        <div>
                            <p className="font-extrabold text-slate-800">3 days trial</p>
                            <p className="text-xs text-slate-500 font-medium">Cancel Anytime</p>
                        </div>
                    </div>
                    <p className="font-bold text-slate-900 text-lg">€0.99</p>
                </div>

                {/* Yearly Option */}
                <div 
                    onClick={() => setSelectedPlan('yearly')}
                    className={`relative rounded-[18px] p-4 border-2 transition-all cursor-pointer flex items-center justify-between ${selectedPlan === 'yearly' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:border-blue-200'}`}
                >
                    <div className="flex items-center gap-4">
                         <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${selectedPlan === 'yearly' ? 'border-blue-500 bg-blue-500' : 'border-slate-300'}`}>
                            {selectedPlan === 'yearly' && <Check size={20} className="text-white" />}
                        </div>
                        <p className="font-extrabold text-slate-800">Yearly</p>
                    </div>
                    <p className="font-bold text-slate-900 text-lg">€29.99</p>
                </div>
            </div>

            {/* Continue Button */}
            <div className="mt-auto">
                <button 
                    onClick={handleContinue}
                    className="w-full bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-bold h-[60px] rounded-[77px] text-lg active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                >
                    Continue <ArrowRight size={24} strokeWidth={3} />
                </button>
                <p className="text-center text-[10px] text-slate-400 font-medium mt-3">
                    €0.99, Then €10.99 / Month
                </p>
            </div>

        </div>
    </div>
  );
};

export default SubscriptionView;

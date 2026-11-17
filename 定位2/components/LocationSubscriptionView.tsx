import React, { useState, useEffect } from 'react';
import { X, Check, Shield } from 'lucide-react';
import SubscriptionExitDialog from './SubscriptionExitDialog';
import SubscriptionDiscountDialog from './SubscriptionDiscountDialog';

interface LocationSubscriptionViewProps {
  phoneNumber: string;
  onBack: () => void;
  onContinue: () => void;
  onGoToTrack?: () => void;
  directExit?: boolean;
}

type PlanType = 'weekly' | 'monthly';

const LocationSubscriptionView: React.FC<LocationSubscriptionViewProps> = ({ 
  phoneNumber, 
  onBack, 
  onContinue,
  onGoToTrack,
  directExit = false
}) => {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('weekly');
  const [showClose, setShowClose] = useState(false);
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [showDiscountDialog, setShowDiscountDialog] = useState(false);
  const [hasOfferedDiscount, setHasOfferedDiscount] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowClose(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    'Phone number location',
    'Unlock 30 days of location history',
    '100% No Ads'
  ];

  const weeklyBasePrice = 2.99;
  const monthlyBasePrice = 9.99;
  const formatPrice = (price: number) => `$${price.toFixed(2)}`;

  return (
    <div className="h-full flex flex-col relative bg-white font-sans">
      {/* Header */}
      <div className="absolute top-0 left-0 p-4 pt-6 z-20">
        {showClose && (
          <button 
            onClick={() => {
              if (directExit) {
                onBack();
                return;
              }
              if (!hasOfferedDiscount) {
                setHasOfferedDiscount(true);
                setShowDiscountDialog(true);
                return;
              }
              setShowExitDialog(true);
            }}
            className="w-10 h-10 flex items-center justify-center bg-black/20 text-white rounded-full active:scale-95 transition-all animate-in fade-in duration-300 backdrop-blur-sm"
          >
            <X size={24} />
          </button>
        )}
      </div>

      {/* Map Background */}
      <div 
        className="h-[45%] relative"
        style={{
          backgroundImage: 'url(/asset/地图1%201.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Status Card */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-[85%] max-w-[320px]">
          <div className="bg-slate-900 rounded-3xl p-5 text-white">
            <p className="text-lg font-semibold text-center mb-3">
              {phoneNumber}
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#F06393] flex items-center justify-center">
                <Check size={12} className="text-white" />
              </div>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9333EA] to-[#F06393] text-sm font-medium">Verified location</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 -mt-6 bg-white rounded-t-[2rem] relative z-10 px-6 pt-8 flex flex-col">
        
        <h2 className="text-xl font-bold text-center text-slate-900 mb-6 leading-snug">
          Get Real-time Location of your<br/>Lover
        </h2>

        {/* Features List */}
        <div className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#F06393] flex items-center justify-center flex-shrink-0">
                <Check size={12} className="text-white" />
              </div>
              <span className="text-sm text-slate-700 font-medium">{feature}</span>
            </div>
          ))}
        </div>

        {/* Plan Selection */}
        <div className="space-y-3 mb-6">
          {/* Weekly Plan */}
          <button
            onClick={() => setSelectedPlan('weekly')}
            className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
              selectedPlan === 'weekly'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedPlan === 'weekly' ? 'border-blue-500' : 'border-gray-300'
              }`}>
                {selectedPlan === 'weekly' && (
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#F06393]" />
                )}
              </div>
              <div className="text-left">
                <p className={`font-semibold text-sm ${
                  selectedPlan === 'weekly' ? 'text-blue-700' : 'text-slate-700'
                }`}>Weekly</p>
                <p className="text-xs text-gray-500">
                  {formatPrice(weeklyBasePrice)}/week
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-500 bg-amber-100 px-2 py-1 rounded-full">POPULAR</span>
          </button>

          {/* Monthly Plan */}
          <button
            onClick={() => setSelectedPlan('monthly')}
            className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between transition-all ${
              selectedPlan === 'monthly'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                selectedPlan === 'monthly' ? 'border-blue-500' : 'border-gray-300'
              }`}>
                {selectedPlan === 'monthly' && (
                  <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#F06393]" />
                )}
              </div>
              <div className="text-left">
                <p className={`font-semibold text-sm ${
                  selectedPlan === 'monthly' ? 'text-blue-700' : 'text-slate-700'
                }`}>Monthly</p>
                <p className="text-xs text-gray-500">
                  {formatPrice(monthlyBasePrice)}/month
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* Continue Button */}
        <button 
          onClick={onContinue}
          className="w-full h-[52px] bg-gradient-to-r from-[#9333EA] to-[#F06393] text-white font-semibold text-base mb-4 transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2"
          style={{ borderRadius: 77 }}
        >
          Continue
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>

        {/* Restore Purchase */}
        <button className="w-full text-center text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors py-2 mb-2 active:scale-95">
          Restore Purchase
        </button>

        {/* Cancel Anytime */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Shield size={14} className="text-blue-500" />
          <span className="text-xs text-gray-500">Cancel Anytime</span>
        </div>

      </div>

      <SubscriptionDiscountDialog
        isOpen={showDiscountDialog}
        durationSeconds={300}
        onAccept={() => {
          setShowDiscountDialog(false);
          onContinue();
        }}
        onReject={() => {
          setShowDiscountDialog(false);
          setShowExitDialog(true);
        }}
        onExpire={() => {
          setShowDiscountDialog(false);
          setShowExitDialog(true);
        }}
      />

      <SubscriptionExitDialog
        isOpen={showExitDialog}
        onClose={() => setShowExitDialog(false)}
        onLeave={onBack}
        onGoToTrack={onGoToTrack}
      />
    </div>
  );
};

export default LocationSubscriptionView;

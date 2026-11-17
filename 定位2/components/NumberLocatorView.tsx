import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, Info } from 'lucide-react';
import CountryCodeSelect from './CountryCodeSelect';
import NumberSearchingView from './NumberSearchingView';
import LocationSubscriptionView from './LocationSubscriptionView';
import LocationResultView from './LocationResultView';

interface NumberLocatorViewProps {
  onBack: () => void;
  onGoToTrack?: () => void;
}

interface Country {
  code: string;
  name: string;
  dial_code: string;
  flag: string;
}

type ViewState = 'input' | 'searching' | 'subscription' | 'result';

const NumberLocatorView: React.FC<NumberLocatorViewProps> = ({ onBack, onGoToTrack }) => {
  const [viewState, setViewState] = useState<ViewState>('input');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fullPhoneNumber, setFullPhoneNumber] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country>({
    code: 'US',
    name: 'United States',
    dial_code: '+1',
    flag: '🇺🇸'
  });
  const [isCountrySelectOpen, setIsCountrySelectOpen] = useState(false);

  const isValid = phoneNumber.length > 5;

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
  };

  const handleContinue = () => {
    if (isValid) {
      const fullNumber = selectedCountry.dial_code + phoneNumber;
      setFullPhoneNumber(fullNumber);
      setViewState('searching');
    }
  };

  const handleSearchComplete = () => {
    setViewState('subscription');
  };

  const handleSubscriptionContinue = () => {
    setViewState('result');
  };

  const handleShare = () => {
    // Handle share functionality
    console.log('Share location');
  };

  const handleHelp = () => {
    // Handle help functionality
    console.log('Show help');
  };

  // Render different views based on state
  if (viewState === 'searching') {
    return (
      <NumberSearchingView
        phoneNumber={fullPhoneNumber}
        onBack={() => setViewState('input')}
        onComplete={handleSearchComplete}
      />
    );
  }

  if (viewState === 'subscription') {
    return (
      <LocationSubscriptionView
        phoneNumber={fullPhoneNumber}
        onBack={() => setViewState('input')}
        onContinue={handleSubscriptionContinue}
        onGoToTrack={onGoToTrack}
      />
    );
  }

  if (viewState === 'result') {
    return (
      <LocationResultView
        phoneNumber={fullPhoneNumber}
        onBack={() => setViewState('subscription')}
        onShare={handleShare}
        onHelp={handleHelp}
      />
    );
  }

  // Input View (default)
  return (
    <div className="h-full flex flex-col relative bg-white font-sans">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center text-slate-700 active:scale-95 transition-transform"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-semibold text-slate-900">Number Locator</h1>
        <div className="w-10"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 flex flex-col overflow-y-auto">
        
        {/* Title */}
        <div className="mt-6 mb-6">
          <h2 className="text-xl font-bold text-slate-900 text-center leading-snug">
            Enter the phone number to see their location
          </h2>
        </div>

        {/* Input Group */}
        <div className="flex items-center gap-3 mb-6 px-2">
          {/* Country Code Trigger */}
          <button 
            onClick={() => setIsCountrySelectOpen(true)}
            className="flex items-center gap-2 bg-gray-50 px-4 py-3 rounded-2xl active:scale-95 transition-transform"
          >
            <span className="text-base font-medium text-slate-700">
              {selectedCountry.code} {selectedCountry.dial_code}
            </span>
            <ChevronDown size={18} className="text-slate-400" />
          </button>

          {/* Phone Input */}
          <div className="flex-1">
            <input 
              type="tel" 
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="2015550123"
              className="w-full text-lg text-slate-800 placeholder:text-gray-300 bg-transparent outline-none py-3"
            />
            <div className="h-[1px] bg-gray-200"></div>
          </div>
        </div>

        {/* Continue Button */}
        <button 
          disabled={!isValid}
          onClick={handleContinue}
          className={`w-full h-[52px] font-semibold text-base mb-4 transition-all duration-200 active:scale-[0.98] ${
            isValid 
            ? 'bg-gradient-to-r from-[#9333EA] to-[#F06393] text-white' 
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
          style={{ borderRadius: 77 }}
        >
          Continue
        </button>

        {/* Select from Contacts */}
        <button className="w-full text-center text-blue-500 font-semibold text-sm active:scale-95 transition-transform py-2 mb-4">
          Select from Contacts
        </button>

        {/* Notice Card */}
        <div className="mb-4 bg-gray-50 rounded-2xl p-4">
          <div className="flex gap-3">
            <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Info size={12} className="text-blue-500" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-800 leading-snug">
               Notice: You need enter full of number to be able to find the location.
              </p>
              <p className="text-xs text-gray-500">
                For example: +1-2015550123
              </p>
              <p className="text-xs text-gray-400">
                *This content is intended for reference purpose only and its accuracy is not guaranteed.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Native Ad Placeholder - Fixed Bottom */}
      <div className="flex-shrink-0 flex flex-col items-center py-3 bg-white border-t border-gray-100">
        <div 
          className="bg-gray-100 rounded-xl flex items-center justify-center"
          style={{ width: 360, height: 236 }}
        >
          <div className="text-center">
            <p className="text-sm text-gray-400 font-medium">Native Ad</p>
            <p className="text-xs text-gray-300 mt-1">360 × 236</p>
          </div>
        </div>
      </div>

      {/* Country Code Select Modal */}
      <CountryCodeSelect 
        isOpen={isCountrySelectOpen}
        onClose={() => setIsCountrySelectOpen(false)}
        onSelect={handleCountrySelect}
      />
    </div>
  );
};

export default NumberLocatorView;

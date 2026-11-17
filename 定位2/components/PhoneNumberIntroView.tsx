import React, { useState } from 'react';
import { ArrowRight, Contact, Info, Phone, UserRoundPlus } from 'lucide-react';

interface PhoneNumberIntroViewProps {
  onContinue: (phoneNumber: string) => void;
  onSkip: () => void;
}

const PhoneNumberIntroView: React.FC<PhoneNumberIntroViewProps> = ({ onContinue, onSkip }) => {
  const [phone, setPhone] = useState('');

  const formattedPhone = phone.replace(/\D/g, '').slice(0, 10);
  const canContinue = formattedPhone.length >= 7;

  return (
    <div className="h-full flex flex-col bg-white font-sans relative overflow-hidden animate-in fade-in duration-500">
      <div className="flex items-center justify-end px-6 pt-5">
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[44px] px-2 text-[14px] font-bold text-slate-500 active:text-blue-600 transition-colors"
        >
          Skip
        </button>
      </div>

      <div className="flex-1 min-h-0 px-8 pt-7 pb-5 flex flex-col">
        <div className="w-14 h-14 rounded-[20px] bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm mb-5">
          <UserRoundPlus size={30} strokeWidth={2.1} />
        </div>

        <h1 className="text-[28px] leading-tight font-black tracking-tight text-slate-950">Number Locator</h1>
        <p className="mt-2 text-[14px] leading-5 font-medium text-slate-500">Find the location of any phone number</p>

        <div className="mt-6">
          <label htmlFor="phone-number-intro" className="block text-[13px] font-extrabold text-slate-700 mb-2">
            Phone number
          </label>
          <div className="h-[62px] rounded-[20px] border-2 border-slate-100 bg-slate-50/70 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50 flex items-center px-4 transition-all">
            <div className="flex items-center gap-2 pr-3 border-r border-slate-200 text-slate-800 font-extrabold">
              <span className="text-[20px]">🇺🇸</span>
              <span>+1</span>
              <span className="text-slate-400 text-lg">⌄</span>
            </div>
            <Phone size={18} className="ml-3 text-blue-500" />
            <input
              id="phone-number-intro"
              type="tel"
              inputMode="numeric"
              value={formattedPhone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="555 012 3456"
              aria-label="Phone number"
              className="min-w-0 flex-1 bg-transparent outline-none px-3 text-[17px] font-bold text-slate-800 placeholder:text-slate-300"
            />
          </div>
          <p className="mt-1.5 text-[11px] font-semibold text-slate-400">Use 7–10 digits for this demo.</p>
        </div>

        <div className="my-4 flex items-center gap-3 text-slate-400 text-[12px] font-bold">
          <div className="h-px bg-slate-200 flex-1" />
          <span>OR</span>
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        <button
          type="button"
          onClick={() => setPhone('5550123456')}
          className="w-full min-h-[56px] rounded-[18px] border border-slate-200 bg-white px-4 flex items-center gap-3 text-left shadow-sm active:scale-[0.99] transition-transform"
        >
          <span className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Contact size={20} />
          </span>
          <span className="flex-1 text-[15px] font-extrabold text-slate-800">Choose from contacts</span>
          <ArrowRight size={20} className="text-slate-400" />
        </button>

        <div className="mt-3 rounded-[16px] bg-[#f2f8f3] px-3.5 py-2.5 flex items-start gap-2.5 text-slate-700">
          <span className="w-5 h-5 rounded-full bg-white text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
            <Info size={13} strokeWidth={2.5} />
          </span>
          <div className="text-[10px] leading-[1.35] font-medium">
            <p>Enter the full number including<br />country code to find the location.</p>
            <p className="text-slate-500 mt-0.5">Example: +1-2015550123</p>
            <p className="text-slate-500 mt-0.5"><span className="text-sky-400">*</span> Results are for reference only and accuracy<br />is not guaranteed.</p>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => onContinue(`+1-${formattedPhone}`)}
            disabled={!canContinue}
            className={`w-full h-[60px] rounded-full font-extrabold text-[18px] flex items-center justify-center gap-2 transition-all ${canContinue ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/20 active:scale-[0.98]' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`}
          >
            Continue <ArrowRight size={22} strokeWidth={2.8} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhoneNumberIntroView;

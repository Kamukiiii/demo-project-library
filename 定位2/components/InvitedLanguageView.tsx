import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';

interface InvitedLanguageViewProps {
  onBack: () => void;
  onContinue: (language: string) => void;
}

const InvitedLanguageView: React.FC<InvitedLanguageViewProps> = ({ onBack, onContinue }) => {
  const [language, setLanguage] = useState('English');

  const options = ['English', '中文', 'Español', 'Français'];

  return (
    <div className="h-full flex flex-col relative bg-white font-sans">
      <div className="absolute top-0 left-0 right-0 h-[240px] bg-gradient-to-b from-[#f4f9ff] to-white pointer-events-none"></div>

      <div className="px-5 pt-6 pb-2 flex items-center gap-3 relative z-10">
        <button
          onClick={onBack}
          className="w-10 h-10 -ml-2 bg-transparent hover:bg-white/50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[20px] font-extrabold text-slate-900">Complete Setup</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-10 relative z-10">
        <div className="mt-5 text-[13px] font-semibold text-slate-600 leading-relaxed">
          Finish a quick setup to get the best experience. You can change this later in Settings.
        </div>

        <div className="mt-6 text-[10px] font-extrabold text-slate-600 uppercase tracking-widest">
          Language
        </div>

        <div className="mt-6 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          {options.map((opt) => {
            const selected = opt === language;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setLanguage(opt)}
                className={`w-full px-5 py-4 flex items-center justify-between text-left transition-colors ${
                  selected ? 'bg-blue-50' : 'bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-[14px] font-extrabold text-slate-900">{opt}</div>
                <div
                  className={`w-7 h-7 rounded-full border flex items-center justify-center ${
                    selected ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 text-transparent'
                  }`}
                >
                  <Check size={16} strokeWidth={3} />
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onContinue(language)}
          className="mt-10 w-full h-[56px] rounded-[18px] bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[16px] shadow-xl shadow-emerald-600/20 active:scale-[0.98] transition-transform"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default InvitedLanguageView;

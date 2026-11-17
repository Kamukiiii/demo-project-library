import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface InvitedBindResultViewProps {
  onBack: () => void;
  title: string;
  message: string;
  primaryActionLabel: string;
  onPrimaryAction: () => void;
}

const InvitedBindResultView: React.FC<InvitedBindResultViewProps> = ({ onBack, title, message, primaryActionLabel, onPrimaryAction }) => {
  return (
    <div className="h-full flex flex-col relative bg-white font-sans">
      <div className="absolute top-0 left-0 right-0 h-[240px] bg-gradient-to-b from-[#fdf4ff] to-white pointer-events-none"></div>

      <div className="px-5 pt-6 pb-2 flex items-center gap-3 relative z-10">
        <button
          onClick={onBack}
          className="w-10 h-10 -ml-2 bg-transparent hover:bg-white/50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[20px] font-extrabold text-slate-900">{title}</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-10 relative z-10">
        <div className="mt-6 w-full h-[180px] rounded-3xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 font-bold">
          Image
        </div>

        <div className="mt-6 text-[14px] font-semibold text-slate-700 leading-relaxed">
          {message}
        </div>

        <button
          type="button"
          onClick={onPrimaryAction}
          className="mt-10 w-full h-[56px] rounded-[18px] bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[16px] shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-transform"
        >
          {primaryActionLabel}
        </button>
      </div>
    </div>
  );
};

export default InvitedBindResultView;


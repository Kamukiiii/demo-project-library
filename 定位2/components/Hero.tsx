import React from 'react';

interface HeroProps {
  onTrack: () => void;
}

const Hero: React.FC<HeroProps> = ({ onTrack }) => {
  return (
    <div className="px-3 pb-3 pt-3">
      <button
        type="button"
        onClick={onTrack}
        className="relative w-full h-[184px] rounded-[24px] bg-gradient-to-br from-[#E8F0FF] via-[#F0EBFF] to-[#E9E2FF] p-2 text-left shadow-[0_12px_28px_rgba(99,102,241,0.14)] overflow-hidden group active:scale-[0.99] transition-transform"
      >
        <div className="absolute -right-8 -top-10 w-32 h-32 rounded-full bg-white/35 blur-2xl pointer-events-none"></div>
        <div className="relative h-full w-full rounded-[18px] bg-white/95 border border-white flex items-center px-5 shadow-[0_8px_22px_rgba(79,70,229,0.10)]">
          <div className="relative w-[96px] h-[132px] shrink-0 flex items-center justify-center">
            <div className="absolute w-[70px] h-[70px] rounded-[26px] rotate-[-12deg] bg-gradient-to-br from-blue-100 via-indigo-50 to-white border border-white shadow-inner"></div>
            <div className="absolute w-[54px] h-[42px] rotate-[-12deg] border-l-[3px] border-b-[3px] border-blue-300 rounded-bl-[24px] rounded-br-[18px]"></div>
            <div className="absolute left-[27px] top-[45px] w-3.5 h-3.5 rounded-full bg-blue-500 ring-4 ring-blue-100 shadow-sm"></div>
            <div className="absolute right-[21px] top-[30px] w-3 h-3 rounded-full bg-indigo-400 ring-4 ring-indigo-100"></div>
            <div className="absolute right-[18px] bottom-[37px] w-2.5 h-2.5 rounded-full bg-sky-400 ring-4 ring-sky-100"></div>
          </div>

          <div className="flex-1 min-w-0 pl-2 pr-1">
            <h2 className="text-slate-900 font-extrabold text-[20px] leading-tight">
              <span className="whitespace-nowrap">Track family</span><br />
              <span className="whitespace-nowrap">&amp; friends</span>
            </h2>
            <p className="text-slate-500 text-[12px] leading-tight mt-2">See their live location.</p>
          </div>
        </div>
      </button>
    </div>
  );
};

export default Hero;

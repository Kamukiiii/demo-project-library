import React from 'react';
import { ChevronRight } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  icon: React.ReactNode;
  iconBgColor: string;
  onClick?: () => void;
  muted?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, icon, iconBgColor, onClick, muted = false }) => {
  return (
    <div 
      onClick={onClick}
      className={`${muted ? 'bg-white/90 shadow-[0_1px_8px_rgba(15,23,42,0.035)] border-slate-100 flex-row items-center gap-3 h-[72px]' : 'bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] border-slate-50 flex-col h-[112px]'} rounded-[18px] p-3 transition-all duration-300 cursor-pointer flex relative border group overflow-hidden hover:shadow-[0_4px_16px_rgba(15,23,42,0.07)]`}
    >
      {/* Icon */}
      <div className={`${iconBgColor} ${muted ? 'opacity-60 mb-0' : 'mb-auto'} w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 duration-300`}>
        {React.cloneElement(icon as React.ReactElement, { size: 24 })}
      </div>
      
      {/* Title */}
      <h3 className={`${muted ? 'text-slate-700' : 'text-slate-800'} font-bold text-[14px] leading-snug pr-10 tracking-tight`}>
        {title}
      </h3>

      {/* Secondary tools stay visually quiet; the whole card remains clickable. */}
      {!muted && (
        <div className="absolute bottom-3 right-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
            <ChevronRight size={21} strokeWidth={2.5} />
          </div>
        </div>
      )}
    </div>
  );
};

export default FeatureCard;

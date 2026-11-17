import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, History, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

interface RouteViewProps {
  onBack: () => void;
}

const RouteView: React.FC<RouteViewProps> = ({ onBack }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    const animate = () => {
      if (isPlaying) {
        setProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 0.3; // Speed of animation
        });
      }
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPlaying]);

  return (
    <div className="h-full flex flex-col relative bg-slate-900 font-sans">
        {/* Satellite Map Background */}
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#2a2a2a]">
             {/* Simulated Satellite Texture */}
             <img 
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Satellite Map" 
                className="w-full h-full object-cover opacity-60 grayscale-[0.2]"
             />
             
             {/* Simulated Map Labels */}
             <div className="absolute top-[20%] left-[30%] text-white/90 text-xs font-bold drop-shadow-md">Azerbaijan</div>
             <div className="absolute top-[35%] left-[60%] text-white/90 text-xs font-bold drop-shadow-md">Turkmenistan</div>
             <div className="absolute top-[40%] left-[45%] text-white/90 text-xs font-bold drop-shadow-md">Tehran</div>
             <div className="absolute top-[50%] left-[25%] text-white/90 text-xs font-bold drop-shadow-md">Saudi Arabia</div>
             <div className="absolute top-[70%] left-[70%] text-white/80 text-[10px] font-medium drop-shadow-md opacity-70">Arabian Sea</div>
        </div>

        {/* Top Controls */}
        <div className="absolute top-6 left-5 right-5 z-20 flex justify-between items-start">
            <button 
                onClick={onBack}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-800 active:scale-95 transition-transform"
            >
                <ArrowLeft size={24} />
            </button>
            <button 
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-800 active:scale-95 transition-transform"
            >
                <History size={24} />
            </button>
        </div>

        {/* Map Marker - Blue Circle with '2' */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 transform -mt-10">
            <div className="relative flex flex-col items-center group cursor-pointer">
                 {/* Pin Body */}
                 <div className="w-12 h-12 bg-[#3b82f6] rounded-full border-[3px] border-white shadow-xl flex items-center justify-center z-10 relative">
                     <span className="text-white font-bold text-xl">2</span>
                 </div>
                 {/* Pin Point */}
                 <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-[#3b82f6] -mt-[1px] z-0"></div>
                 
                 {/* Radar Pulse Effect for 'Loading' feel */}
                 <div className="absolute top-[24px] left-[24px] -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-400/20 rounded-full animate-ping pointer-events-none"></div>
                 <div className="absolute top-[24px] left-[24px] -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-blue-400/30 rounded-full animate-pulse pointer-events-none"></div>
            </div>
        </div>

        {/* Bottom Sheet Control */}
        <div className="mt-auto relative z-20 bg-white pt-5 pb-8 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
            {/* Date Nav */}
            <div className="flex items-center justify-center gap-12 mb-8">
                <button className="text-slate-400 hover:text-slate-800 transition-colors">
                    <ChevronLeft size={24} />
                </button>
                <span className="font-bold text-slate-800 text-lg">Today</span>
                <button className="text-slate-400 hover:text-slate-800 transition-colors">
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Timeline Controls */}
            <div className="px-8 flex items-center gap-5">
                 {/* Progress Bar */}
                 <div 
                    className="flex-1 h-1 bg-slate-200 rounded-full relative overflow-visible cursor-pointer"
                    onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
                        setProgress(percentage);
                    }}
                >
                      {/* Fill */}
                      <div 
                        className="absolute left-0 top-0 bottom-0 bg-[#3b82f6] rounded-full transition-all duration-75 ease-linear"
                        style={{ width: `${progress}%` }}
                      ></div>
                      {/* Thumb */}
                      <div 
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-[#3b82f6] rounded-full border-[3px] border-white shadow-md transition-all duration-75 ease-linear"
                        style={{ left: `${progress}%`, transform: `translate(-50%, -50%)` }}
                      ></div>
                 </div>

                 {/* Play Button */}
                 <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-11 h-11 bg-blue-50 hover:bg-blue-100 rounded-full flex items-center justify-center text-[#3b82f6] transition-colors flex-shrink-0"
                 >
                     {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-0.5" />}
                 </button>
            </div>
        </div>
    </div>
  );
};

export default RouteView;
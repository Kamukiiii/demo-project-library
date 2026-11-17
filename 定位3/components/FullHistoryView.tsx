import React from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Navigation, RefreshCw } from 'lucide-react';

interface FullHistoryViewProps {
  onBack: () => void;
  onBackToMap: () => void;
}

const FullHistoryView: React.FC<FullHistoryViewProps> = ({ onBack, onBackToMap }) => {
  const historyItems = [
    { id: 1, time: '15:26-17:42', address: '中国福建省福州市晋安区亚兴路50-1号 邮政编码: 350009' },
    { id: 2, time: '15:16-15:25', address: '3HX9+VWH, Al Wakra South West, 卡塔尔' },
    { id: 3, time: '14:36-15:15', address: '中国福建省福州市晋安区亚兴路50-1号 邮政编码: 350009' },
    { id: 4, time: '14:26-14:35', address: '3HX9+VWH, Al Wakra South West, 卡塔尔' },
    { id: 5, time: '13:51-14:25', address: '中国福建省福州市晋安区亚兴路50-1号 邮政编码: 350009' },
  ];

  return (
    <div className="h-full flex flex-col bg-white font-sans relative">
      {/* Header */}
      <div className="px-5 py-4 flex items-center gap-4 bg-white sticky top-0 z-20">
        <button 
            onClick={onBack}
            className="p-2 -ml-2 text-slate-700 hover:bg-slate-50 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-extrabold text-slate-800">SM-G960U1 Location</h1>
      </div>

      {/* Date Navigator */}
      <div className="flex items-center justify-center gap-8 py-2 mb-2">
          <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <ChevronLeft size={24} />
          </button>
          <span className="text-lg font-bold text-slate-800">2026-01-27</span>
          <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <ChevronRight size={24} />
          </button>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto px-6 pb-32">
          <div className="space-y-6">
              {historyItems.map((item) => (
                  <div key={item.id} className="flex gap-4 group cursor-pointer">
                      {/* Number Badge */}
                      <div className="flex-shrink-0 pt-1">
                          <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 font-bold flex items-center justify-center text-sm group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                              {item.id}
                          </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 border-b border-slate-50 pb-4">
                          <div className="flex justify-between items-start mb-2">
                              <p className="text-slate-400 text-sm font-semibold">{item.time}</p>
                              <Navigation size={16} className="text-slate-800 fill-slate-800 rotate-45 transform" />
                          </div>
                          <p className="text-slate-800 font-bold text-sm leading-relaxed pr-2">
                              {item.address}
                          </p>
                      </div>
                  </div>
              ))}
          </div>
      </div>

      {/* Bottom Floating Action */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-transparent pt-10 pb-10 z-10 flex flex-col items-center">
          
          {/* Back to Map Button - Themed */}
          <button 
            onClick={onBackToMap}
            className="flex items-center gap-2 bg-gradient-to-br from-blue-600 to-blue-500 text-white px-8 h-[60px] rounded-[77px] font-bold transition-all hover:scale-105 active:scale-95"
          >
              <RefreshCw size={24} className="stroke-[2.5]" />
              <span>Back to Map</span>
          </button>

      </div>
    </div>
  );
};

export default FullHistoryView;
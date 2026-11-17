
import React from 'react';
import { Menu, HelpCircle } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showHeader?: boolean;
  fullScreen?: boolean;
  onHelp?: () => void;
  onSettings?: () => void;
  onPremium?: () => void;
  embedded?: boolean;
  autoHeight?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title = "Location Tracker", 
  showHeader = true, 
  fullScreen = false,
  onHelp,
  onSettings,
  onPremium,
  embedded = false,
  autoHeight = false
}) => {

  const PhoneFrame = (
      <div 
        style={{ width: '360px', height: autoHeight ? 'auto' : '800px', minHeight: '800px' }}
        className="bg-[#f8fafc] relative overflow-hidden flex flex-col shrink-0"
      >
        
        {/* Header */}
        {showHeader && (
          <header className="h-16 px-4 flex justify-between items-center bg-[#f8fafc] text-slate-800 z-50 sticky top-0 shrink-0">
            <button 
              onClick={onSettings}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-blue-600"
            >
              <Menu size={22} />
            </button>
            
            <h1 className="text-[18px] font-medium tracking-wide text-blue-600 drop-shadow-sm">
              {title}
            </h1>
            
            <div className="flex items-center gap-1">
              <button 
                onClick={onPremium}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-amber-500"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px]">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </button>
              <button 
                onClick={onHelp}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors text-blue-600"
              >
                <HelpCircle size={22} />
              </button>
            </div>
          </header>
        )}

        {/* Content */}
        <main className={`flex-1 relative z-0 ${autoHeight ? '' : 'overflow-y-auto no-scrollbar'} ${fullScreen ? '' : 'pb-8'}`}>
          {children}
        </main>
      </div>
  );

  if (embedded) {
      return PhoneFrame;
  }

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4 font-sans">
      {PhoneFrame}
    </div>
  );
};

export default Layout;

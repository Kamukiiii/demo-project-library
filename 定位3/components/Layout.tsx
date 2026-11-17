
import React from 'react';
import { Settings, Crown } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  showHeader?: boolean;
  fullScreen?: boolean;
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
  onSettings,
  onPremium,
  embedded = false,
  autoHeight = false
}) => {

  const PhoneFrame = (
      <div 
        style={{ width: 'min(360px, 100%)', height: autoHeight ? 'auto' : '800px', minHeight: '800px' }}
        className="relative overflow-hidden flex flex-col shrink-0"
      >
        
        {/* Header */}
        {showHeader && (
          <header className="h-16 px-4 flex justify-between items-center bg-[#f6f9ff] text-[#172a46] z-50 sticky top-0 shrink-0">
            <button 
              onClick={onSettings}
              type="button"
              aria-label="Settings"
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors text-[#1176ff]"
            >
              <Settings size={22} />
            </button>
            
            <h1 className="text-[18px] font-extrabold tracking-tight text-[#172a46]">
              {title}
            </h1>
            
            <div className="flex items-center gap-1">
              <button 
                onClick={onPremium}
                type="button"
                aria-label="Premium plans"
                title="Premium plans"
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors text-[#a57934]"
              >
                <Crown size={22} strokeWidth={2} />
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

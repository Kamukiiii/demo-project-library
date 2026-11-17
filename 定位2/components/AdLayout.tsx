
import React from 'react';

export type AdLayoutType = 'ICON_BTN' | 'ICON_IMG_BTN' | 'IMG__CONTENT_SM' | 'IMG__ICON_BTN' | 'IMG__CONTENT_BTN_RIGHT';

interface AdLayoutProps {
  type: AdLayoutType;
  className?: string;
  onClick?: () => void;
}

const AdLayout: React.FC<AdLayoutProps> = ({ type, className = '', onClick }) => {
  
  // --- LAYOUT 1: ICON_BTN (Height ~120px) ---
  // Structure: Icon + Text (Top), CTA Button (Bottom)
  if (type === 'ICON_BTN') {
    return (
      <div
        className={`w-full h-[120px] bg-white border-2 border-slate-100 flex flex-col p-2 relative overflow-hidden select-none ${className}`}
        style={{ boxSizing: 'border-box' }}
        onClick={onClick}
      >
        <div className="flex flex-1 gap-3 min-h-0">
            {/* Ad Icon */}
            <div className="w-12 h-12 shrink-0">
                <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1024px-Google_Ads_logo.svg.png" 
                    alt="Ad Icon" 
                    className="w-full h-full object-contain rounded-lg shadow-sm"
                />
            </div>

            {/* Text Content */}
            <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-center gap-2 mb-0.5">
                    <span className="bg-slate-200 text-slate-500 text-[10px] font-bold px-1 rounded-[3px] leading-tight">Ad</span>
                    <h4 className="font-bold text-slate-900 text-sm truncate leading-tight">Test Ad: Google Ads</h4>
                </div>
                <p className="text-xs text-slate-500 leading-tight line-clamp-2 overflow-hidden">
                    Stay up to date with your Ads Check how your ads are performing
                </p>
            </div>
            
            {/* Top Right Label */}
            <div className="text-cyan-500 text-[10px] self-start leading-none shrink-0 ml-1">
                谷歌广告
            </div>
        </div>

        {/* Bottom CTA Button */}
        <button className="w-full bg-[#6d7dfc] hover:bg-[#5b6bf0] text-white text-sm font-bold py-2.5 rounded-full mt-1 active:scale-[0.99] transition-transform shadow-sm uppercase tracking-wide">
            INSTALL
        </button>
      </div>
    );
  }

  // --- LAYOUT 2: ICON_IMG_BTN (Height ~280px-300px recommended) ---
  // Structure: Header (Icon+Text) + Big Image (Middle) + CTA Button (Bottom)
  if (type === 'ICON_IMG_BTN') {
    return (
      <div
        className={`w-full bg-white border-2 border-[#6d7dfc] flex flex-col p-3 relative overflow-hidden select-none ${className}`}
        style={{ boxSizing: 'border-box' }}
        onClick={onClick}
      >
        {/* Header Section */}
        <div className="flex gap-3 mb-3">
             {/* Ad Icon */}
             <div className="w-12 h-12 shrink-0">
                <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1024px-Google_Ads_logo.svg.png" 
                    alt="Ad Icon" 
                    className="w-full h-full object-contain rounded-lg shadow-sm"
                />
            </div>

             {/* Text Content */}
             <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1">
                    <span className="bg-slate-200 text-slate-500 text-[10px] font-bold px-1 rounded-[3px] leading-tight">Ad</span>
                    <h4 className="font-bold text-slate-900 text-sm truncate leading-tight">Test Ad: Google Ads</h4>
                </div>
                <p className="text-xs text-slate-500 leading-tight truncate">
                    Stay up to date with your Ads Check how your ads are performing
                </p>
            </div>

             {/* Top Right Label */}
             <div className="text-cyan-500 text-[10px] self-start leading-none shrink-0 ml-1">
                谷歌广告
            </div>
        </div>

        {/* Middle Image Section */}
        <div className="flex-1 w-full min-h-[120px] mb-3 flex items-center justify-center">
             <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1024px-Google_Ads_logo.svg.png"
                alt="Ad Media"
                className="h-28 w-auto object-contain"
             />
        </div>

        {/* Bottom CTA Button */}
        <button className="w-full bg-[#6d7dfc] hover:bg-[#5b6bf0] text-white text-lg font-bold py-3 rounded-full shadow-md active:scale-[0.99] transition-transform uppercase tracking-wide">
            INSTALL
        </button>

      </div>
    );
  }

  // --- LAYOUT 3: IMG__CONTENT_SM (Height ~100-120px) ---
  // Structure: Left (Big Image) + Right (Text + Black Button)
  if (type === 'IMG__CONTENT_SM') {
    return (
      <div
        className={`w-full h-[120px] bg-white border-2 border-[#6d7dfc] flex p-3 relative overflow-hidden select-none gap-3 ${className}`}
        style={{ boxSizing: 'border-box' }}
        onClick={onClick}
      >
        {/* Top Right Label (Absolute) */}
        <div className="absolute top-1 right-1 text-cyan-500 text-[10px] leading-none z-10 bg-white/80 px-1">
            谷歌广告
        </div>

        {/* Left: Big Media Image */}
        <div className="h-full aspect-square shrink-0 flex items-center justify-center">
             <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1024px-Google_Ads_logo.svg.png" 
                alt="Ad Media" 
                className="w-full h-full object-contain"
            />
        </div>

        {/* Right: Content & CTA */}
        <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
             <div>
                <div className="flex items-center gap-2 mb-1 pr-8">
                    <span className="bg-slate-200 text-slate-500 text-[10px] font-bold px-1 rounded-[3px] leading-tight shrink-0">Ad</span>
                    <h4 className="font-bold text-slate-900 text-sm truncate leading-tight">Test Ad: Go...</h4>
                </div>
                <p className="text-xs text-slate-500 leading-tight line-clamp-2 overflow-hidden mb-1">
                    Stay up to date with your Ads C...
                </p>
             </div>

             {/* CTA Button - Black */}
             <button className="bg-black hover:bg-slate-800 text-white text-lg font-bold py-1.5 w-full rounded-full active:scale-[0.99] transition-transform uppercase tracking-wide shadow-md">
                INSTALL
             </button>
        </div>
      </div>
    );
  }

  // --- LAYOUT 4: IMG__ICON_BTN (Height 300px) ---
  // Structure: 
  // Top Area: Flex Row
  //   Left: Big Media Image
  //   Right: Icon + Text
  // Bottom: CTA Button
  if (type === 'IMG__ICON_BTN') {
    return (
      <div
        className={`w-full h-[300px] bg-white border-2 border-[#6d7dfc] flex flex-col p-4 relative overflow-hidden select-none ${className}`}
        style={{ boxSizing: 'border-box' }}
        onClick={onClick}
      >
        {/* Top Right Label */}
        <div className="absolute top-0 right-0 bg-[#e0f7fa] text-cyan-600 text-[10px] px-2 py-0.5 z-10">
            谷歌广告
        </div>

        {/* Top Content Area */}
        <div className="flex flex-1 min-h-0 gap-4 mb-4 pt-4">
             {/* Left: Big Media Image */}
             <div className="w-1/2 h-full flex items-center justify-center">
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1024px-Google_Ads_logo.svg.png" 
                    alt="Ad Media" 
                    className="w-full h-full object-contain"
                  />
             </div>

             {/* Right: Icon + Text Details */}
             <div className="flex-1 flex flex-col justify-center min-w-0">
                  <div className="w-14 h-14 mb-2 shrink-0">
                      <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1024px-Google_Ads_logo.svg.png" 
                        alt="Ad Icon" 
                        className="w-full h-full object-contain rounded-lg"
                      />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                      <span className="bg-slate-200 text-slate-500 text-[10px] font-bold px-1 rounded-[3px] leading-tight shrink-0">Ad</span>
                      <h4 className="font-bold text-slate-900 text-sm truncate leading-tight">Test Ad: Go...</h4>
                  </div>
                  <p className="text-sm text-slate-500 leading-snug line-clamp-3 overflow-hidden">
                      Stay up to date with your Ads Check how your ads are performing
                  </p>
             </div>
        </div>

        {/* Bottom CTA Button */}
        <button className="w-full bg-[#8b7dfc] hover:bg-[#7a6ceb] text-white text-2xl font-bold py-4 rounded-full shadow-lg active:scale-[0.99] transition-transform uppercase tracking-wide">
            INSTALL
        </button>
      </div>
    );
  }

  // --- LAYOUT 5: IMG__CONTENT_BTN_RIGHT (Height ~120px) ---
  // Structure: Left (Image) + Middle (Text) + Right (Install Text + Arrow)
  if (type === 'IMG__CONTENT_BTN_RIGHT') {
      return (
          <div 
            className={`w-full h-[120px] bg-white border-2 border-[#6d7dfc] flex items-center p-3 relative overflow-hidden select-none gap-3 ${className}`}
            style={{ boxSizing: 'border-box' }}
            onClick={onClick}
          >
               {/* Top Right Label */}
               <div className="absolute top-0 right-0 bg-[#e0f7fa] text-cyan-600 text-[10px] px-1.5 py-0.5 z-10">
                   谷歌广告
               </div>

               {/* Left Image */}
               <div className="h-full aspect-square shrink-0 flex items-center justify-center">
                   <img
                       src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Google_Ads_logo.svg/1024px-Google_Ads_logo.svg.png"
                       alt="Ad Media"
                       className="w-full h-full object-contain"
                   />
               </div>

               {/* Middle Content */}
               <div className="flex-1 min-w-0 flex flex-col justify-center h-full">
                   <div className="flex items-center gap-2 mb-1">
                       <span className="bg-slate-200 text-slate-500 text-[10px] font-bold px-1 rounded-[3px] leading-tight shrink-0">Ad</span>
                       <h4 className="font-bold text-slate-900 text-lg truncate leading-tight">Test Ad: Google Ads</h4>
                   </div>
                   <p className="text-sm text-slate-500 leading-tight line-clamp-2 overflow-hidden">
                       Stay up to date with your Ads Check how your ads are performing
                   </p>
               </div>

               {/* Right CTA */}
               <div className="flex items-center gap-1 shrink-0">
                   <span className="text-[#6d7dfc] font-bold text-xl uppercase">INSTALL</span>
                   <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-[#6d7dfc]">
                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                           <path d="M9 18l6-6-6-6" />
                       </svg>
                   </div>
               </div>
          </div>
      );
  }

  return null;
};

export default AdLayout;

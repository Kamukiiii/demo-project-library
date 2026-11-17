
import React, { useState } from 'react';
import { ArrowLeft, Navigation, MoreVertical, Phone, Map as MapIcon, Link, Route as RouteIcon, Navigation2, BellRing, PhoneCall, Bell, MessageCircle, MessageSquareText, X } from 'lucide-react';
import MapLayersDialog from './MapLayersDialog';

interface TrackerDetailViewProps {
  onBack: () => void;
  onMoreDetails: (date?: Date) => void;
  onRoute?: () => void;
  onNavigator?: () => void;
  onPhoneNumberLocation?: () => void;
  tracker?: {
      name: string;
      address: string;
      lastUpdate: string;
      battery: number;
      phoneNumber?: string;
      permissions?: {
          location: boolean;
          background: boolean;
      };
      isOnline?: boolean;
  };
}

// Helper to check if date is older than 24 hours
const isDataOld = (dateStr: string) => {
    // Treat "Just now" as fresh data
    if (dateStr === 'Just now') return false;
    
    // For demo purposes, check if date is today (simulated as 2026-03-04)
    // In real app, this would compare timestamps
    return dateStr !== '03-04'; 
};

const TrackerDetailView: React.FC<TrackerDetailViewProps> = ({ 
    onBack, 
    onMoreDetails,
    onRoute,
    onNavigator,
    onPhoneNumberLocation,
    tracker = {
        name: 'SM-A536U1',
        address: '50-1 Yaxing Road, Jinan District, Fuzhou, Fujian, China, 350009',
        lastUpdate: '01-26', // Keep this default for now if no tracker passed
        battery: 81,
        permissions: { location: true, background: false },
        isOnline: false
    }
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showMapLayers, setShowMapLayers] = useState(false);
  const [mapType, setMapType] = useState<'light' | 'dark' | 'satellite'>('light');
  const [showRemindActions, setShowRemindActions] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  
  // Use passed tracker data or defaults
  // If we have a real tracker, check its online status. 
  // If it's the default mock one, use the date-based logic.
  const trackerDate = tracker.lastUpdate; 
  
  // If isOnline is explicitly provided, use it. Otherwise fall back to date logic.
  const isOnline = tracker.isOnline !== undefined ? tracker.isOnline : !isDataOld(trackerDate);
  const showRemindButton = !isOnline; // Show remind button if offline
  
  const permissions = tracker.permissions || { location: true, background: true };
  const phoneNumber = tracker.phoneNumber || '';

  const showLocalToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2000);
  };

  const remindMessage = `${tracker.name} please open CyanLocate to update your location.`;

  const handleRemindCall = () => {
    setShowRemindActions(false);
    window.location.href = `tel:${phoneNumber}`;
  };

  const handleRemindSms = () => {
    setShowRemindActions(false);
    const url = `sms:${phoneNumber}?&body=${encodeURIComponent(remindMessage)}`;
    window.location.href = url;
  };

  const handleRemindWhatsapp = () => {
    setShowRemindActions(false);
    const url = phoneNumber ? `https://wa.me/${encodeURIComponent(phoneNumber)}?text=${encodeURIComponent(remindMessage)}` : `https://wa.me/?text=${encodeURIComponent(remindMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleRemindNotification = async () => {
    setShowRemindActions(false);
    if (!('Notification' in window)) {
      showLocalToast('Notifications not supported');
      return;
    }
    if (Notification.permission === 'granted') {
      new Notification('CyanLocate', { body: remindMessage });
      showLocalToast('Notification sent');
      return;
    }
    if (Notification.permission === 'denied') {
      showLocalToast('Notification blocked');
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        new Notification('CyanLocate', { body: remindMessage });
        showLocalToast('Notification sent');
      } else {
        showLocalToast('Notification not allowed');
      }
    } catch {
      showLocalToast('Unable to send');
    }
  };

  return (
    <div className="h-full flex flex-col relative bg-slate-100 font-sans">
      {/* Map Background (Shared consistency) */}
      <div className="absolute inset-0 z-0 bg-[#fdf4ff] overflow-hidden">
         <div className={`absolute inset-0 transition-opacity duration-500 ${mapType === 'dark' ? 'opacity-0' : 'opacity-30'}`} style={{
             backgroundImage: 'repeating-linear-gradient(45deg, #e9d5ff 0, #e9d5ff 1px, transparent 0, transparent 50%)',
             backgroundSize: '20px 20px'
         }}></div>
         
         {/* Dark Mode Overlay */}
         <div className={`absolute inset-0 bg-[#1e293b] transition-opacity duration-500 ${mapType === 'dark' ? 'opacity-100' : 'opacity-0'}`}></div>
         
         {/* Satellite Overlay */}
         {mapType === 'satellite' && (
             <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                className="absolute inset-0 w-full h-full object-cover opacity-100"
                alt="Satellite"
             />
         )}

         {/* Vector Map Elements (Hide on Satellite) */}
         {mapType !== 'satellite' && (
             <svg className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                 <path d="M-50 200 Q 150 100 300 250 T 600 200" fill="none" stroke={mapType === 'dark' ? '#334155' : '#d8b4fe'} strokeWidth="30" />
                 <path d="M100 -50 Q 200 300 100 800" fill="none" stroke={mapType === 'dark' ? '#475569' : '#fff'} strokeWidth="20" />
             </svg>
         )}
      </div>

      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 z-20 px-5 pt-6 flex flex-col gap-4">
        {/* Header Row */}
        <div className="flex justify-between items-center relative">
            <button 
              onClick={onBack}
              className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform shadow-sm"
            >
              <ArrowLeft size={24} />
            </button>
            
            {/* Title */}
            <h1 className="text-lg font-extrabold text-slate-800 absolute left-1/2 -translate-x-1/2">
                Tracker Detail
            </h1>
            
            <div className="flex items-center gap-3">
                 <button 
                    onClick={() => setShowMapLayers(true)}
                    className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform hover:text-blue-600 shadow-sm"
                >
                    <MapIcon size={24} />
                </button>
            </div>
        </div>

        {/* Top Notification Pill */}
        <div className="bg-white/90 backdrop-blur-sm px-4 py-3 rounded-full border border-white/50 flex items-center gap-3 self-center mx-4 animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
                <span className="font-bold text-xs">✨</span>
            </div>
            <p className="text-xs font-medium text-slate-600 truncate max-w-[200px]">
                <span className="font-bold text-slate-800">Safety Update!</span> Review the latest zone alerts...
            </p>
        </div>
      </div>

      {/* Map Markers & Tooltip */}
      <div className="absolute inset-0 z-10 pointer-events-none">
         {/* Address Tooltip Card */}
         <div className="absolute top-[26%] left-1/2 -translate-x-1/2 w-[85%] bg-white rounded-2xl p-4 shadow-xl shadow-blue-100 pointer-events-auto border border-blue-50">
            <div className="flex justify-between items-start gap-4">
                <div>
                    <p className="font-bold text-slate-800 text-sm leading-snug">
                        {tracker.address}
                    </p>
                    <p className="text-slate-400 text-xs font-semibold mt-1">20:45 - 22:19</p>
                </div>
                <button className="text-slate-400 hover:text-blue-600 transition-colors">
                    <Navigation size={24} className="fill-current" />
                </button>
            </div>
            {/* Triangle Pointer */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white transform rotate-45 border-r border-b border-blue-50"></div>
         </div>

         {/* Center Number Marker */}
         <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full border-[3px] border-white shadow-lg flex items-center justify-center z-10 relative">
                <span className="text-white text-lg font-bold">1</span>
            </div>
            <div className="w-4 h-4 bg-cyan-500 rotate-45 -mt-3 border-r-[3px] border-b-[3px] border-white z-0 rounded-sm"></div>
         </div>
      </div>

      {/* Bottom Interface */}
      <div className="mt-auto relative z-20">
         {/* Floating Pill Card */}
         <div className="px-6 mb-4 pointer-events-none">
            <div
              onClick={onPhoneNumberLocation}
              className="bg-white/90 rounded-2xl p-2 pr-5 shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex items-center gap-3 w-full pointer-events-auto border border-white/50 backdrop-blur-md cursor-pointer active:scale-[0.99] transition-transform"
            >
                <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-500">
                    <Phone size={24} className="fill-cyan-500 text-cyan-500" />
                </div>
                <div className="flex-1">
                     <p className="font-bold text-slate-800 text-sm">Phone number location</p>
                </div>
                {/* Small illustration */}
                <div className="w-12 h-8 relative opacity-80">
                    <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center overflow-hidden">
                       <div className="w-full h-full bg-blue-200"></div>
                    </div>
                    <div className="absolute top-0 right-5 w-3 h-3 bg-cyan-500 rounded-full border-2 border-white z-10"></div>
                </div>
            </div>
         </div>

         {/* Bottom Sheet Details */}
         <div className="bg-white rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.06)] pb-8 pt-2 overflow-hidden">
            {/* Handle */}
            <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto mt-3 mb-5"></div>

            {/* Header */}
            <div className="px-6 mb-4 flex justify-between items-center">
                <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">{tracker.name}'s Location</h2>
                {isOnline ? (
                    <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-bold text-green-700">Online</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
                        <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                        <span className="text-xs font-bold text-slate-500">Offline</span>
                    </div>
                )}
            </div>
            
            <div className="w-full h-px bg-slate-100 mb-4"></div>

            {/* Content */}
            <div className="px-6 relative">
                <div className="flex justify-between items-center mb-3">
                    <p className="text-slate-500 font-semibold text-xs">{trackerDate}</p>
                    
                    {/* Remind Button (Only shown if data is old) */}
                    {showRemindButton && (
                        <button
                          type="button"
                          onClick={() => setShowRemindActions(true)}
                          className="flex items-center gap-1.5 bg-sky-50 px-3 py-1.5 rounded-full text-sky-500 font-bold text-[10px] hover:bg-sky-100 transition-colors active:scale-95 animate-in fade-in zoom-in duration-300"
                        >
                            <BellRing size={12} className="fill-current" />
                            Remind to Update
                        </button>
                    )}
                </div>

                {/* Timeline Item */}
                <div className="bg-slate-50 rounded-xl p-4 flex gap-3 border border-slate-100 mb-6 relative">
                    <div className="flex-shrink-0">
                         <div className="w-8 h-8 bg-[#1e88e5] rounded-full border-2 border-white shadow-sm flex items-center justify-center text-white text-sm font-bold bg-gradient-to-br from-blue-500 to-cyan-500">
                             1
                         </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-800 text-sm leading-snug line-clamp-2">
                            {tracker.address}
                        </p>
                        <p className="text-slate-400 text-xs font-semibold mt-1">20:45 - 22:19</p>
                    </div>

                    <button 
                        onClick={() => setShowMenu(!showMenu)}
                        className={`flex-shrink-0 self-center w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-200 transition-colors ${showMenu ? 'bg-blue-100 text-blue-600' : 'text-slate-400'}`}
                    >
                        <MoreVertical size={24} />
                    </button>

                    {/* Popup Menu */}
                    {showMenu && (
                        <div className="absolute right-0 top-12 w-40 bg-white rounded-2xl shadow-xl shadow-blue-100/50 border border-slate-100 p-1.5 z-30 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowMenu(false);
                                    if (onRoute) onRoute();
                                }}
                                className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-blue-50 rounded-xl text-slate-700 transition-colors"
                            >
                                <RouteIcon size={24} className="text-blue-500" />
                                <span className="text-sm font-bold">Route</span>
                            </button>
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowMenu(false);
                                    if (onNavigator) onNavigator();
                                }}
                                className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-blue-50 rounded-xl text-slate-700 transition-colors"
                            >
                                <Navigation2 size={24} className="text-blue-500" />
                                <span className="text-sm font-bold">Navigator</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Permission Warnings */}
                {!permissions.location ? (
                        <div className="mb-4 bg-sky-50 border border-sky-100 rounded-lg p-3 flex items-start gap-3 animate-in slide-in-from-top-2 duration-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0"></div>
                        <div>
                            <p className="text-sky-600 font-bold text-xs leading-tight">Location access disabled</p>
                            <p className="text-sky-400 text-[10px] mt-0.5 leading-tight">Tap to remind them to enable it</p>
                        </div>
                        </div>
                ) : !permissions.background ? (
                        <div className="mb-4 bg-orange-50 border border-orange-100 rounded-lg p-3 flex items-start gap-3 animate-in slide-in-from-top-2 duration-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 shrink-0"></div>
                        <div>
                            <p className="text-orange-600 font-bold text-xs leading-tight">Background location off</p>
                            <p className="text-orange-400 text-[10px] mt-0.5 leading-tight">Tap to remind them to enable "Always Allow"</p>
                        </div>
                        </div>
                ) : null}

                {/* Main Action Button */}
                <button 
                    onClick={() => {
                        // Assuming the date is '2026-01-26' based on the mock data displayed
                        // In a real app, this would be passed as a prop or derived from real data
                        onMoreDetails(new Date('2026-01-26'));
                    }}
                    className="w-full bg-gradient-to-br from-blue-600 to-cyan-500 active:scale-[0.98] text-white font-bold h-[60px] rounded-[77px] flex items-center justify-center gap-2 transition-all"
                >
                    <span className="text-lg">More details</span>
                    <Link size={24} className="stroke-[2.5]" />
                </button>
            </div>
         </div>
      </div>
      
      {/* Click outside to close menu handler */}
      {showMenu && <div className="absolute inset-0 z-20" onClick={() => setShowMenu(false)} />}

      {/* Map Layers Dialog */}
      <MapLayersDialog 
         isOpen={showMapLayers} 
         onClose={() => setShowMapLayers(false)}
         selectedLayer={mapType}
         onSelectLayer={(type) => setMapType(type)}
      />

      {showRemindActions && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center p-6">
          <button
            type="button"
            className="absolute inset-0 bg-black/40 animate-in fade-in duration-150"
            onClick={() => setShowRemindActions(false)}
            aria-label="Close"
          />
          <div className="relative z-10 w-full max-w-[320px] bg-white rounded-[28px] shadow-2xl border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-5 pt-5 pb-4 flex items-center justify-between">
              <div>
                <div className="text-[16px] font-extrabold text-slate-900">Remind via</div>
                <div className="text-[12px] font-semibold text-slate-500 mt-1">Choose how to remind {tracker.name}</div>
              </div>
              <button
                type="button"
                onClick={() => setShowRemindActions(false)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-5 pb-5 space-y-2">
              <button
                type="button"
                onClick={handleRemindCall}
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <PhoneCall size={20} />
                  </div>
                  <div>
                    <div className="text-[14px] font-extrabold text-slate-900">Call</div>
                    <div className="text-[12px] font-semibold text-slate-500">{phoneNumber ? phoneNumber : 'Open dialer'}</div>
                  </div>
                </div>
                <div className="text-slate-300">›</div>
              </button>

              <button
                type="button"
                onClick={handleRemindNotification}
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Bell size={20} />
                  </div>
                  <div>
                    <div className="text-[14px] font-extrabold text-slate-900">Notification</div>
                    <div className="text-[12px] font-semibold text-slate-500">Send a local reminder</div>
                  </div>
                </div>
                <div className="text-slate-300">›</div>
              </button>

              <button
                type="button"
                onClick={handleRemindWhatsapp}
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <div className="text-[14px] font-extrabold text-slate-900">WhatsApp</div>
                    <div className="text-[12px] font-semibold text-slate-500">Send a message</div>
                  </div>
                </div>
                <div className="text-slate-300">›</div>
              </button>

              <button
                type="button"
                onClick={handleRemindSms}
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <MessageSquareText size={20} />
                  </div>
                  <div>
                    <div className="text-[14px] font-extrabold text-slate-900">SMS</div>
                    <div className="text-[12px] font-semibold text-slate-500">Open Messages</div>
                  </div>
                </div>
                <div className="text-slate-300">›</div>
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="absolute left-0 right-0 bottom-6 z-[90] flex justify-center px-6 pointer-events-none animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="bg-slate-900/90 text-white text-[13px] font-bold px-4 py-3 rounded-2xl shadow-xl backdrop-blur-md">
            {toast}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackerDetailView;

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowLeft, Map as MapIcon, HelpCircle, Crosshair, Phone, ChevronRight, ChevronDown, Plus, Radar, Navigation, MapPin, X, Bell, Battery, FileText } from 'lucide-react';
import MapLayersDialog from './MapLayersDialog';
import MapFriendsTabs from './MapFriendsTabs';

export interface TrackerData {
    id: string;
    name: string;
    battery: number;
    address: string;
    lastUpdate: string;
    initial: string;
    color: string;
    code: string;
    lat?: number;
    lng?: number;
    // New permission status fields
    permissions?: {
        location: boolean; // True if location permission granted
        background: boolean; // True if background location granted
    };
    isOnline?: boolean; // New online status field
    isDemo?: boolean;
    isActivated?: boolean;
}

interface MapViewProps {
  trackers?: TrackerData[];
  onBack: () => void;
  onSelectDevice?: (tracker: TrackerData) => void;
  onInviteFriend: () => void;
  onPhoneNumberLocation?: () => void;
  onSOS?: () => void;
  onHelp?: () => void;
  onNavigateToManageTracker?: () => void;
  hasNotificationPermission?: boolean;
  onRequestNotificationPermission?: () => void;
  hasLocationPermission?: boolean;
  userLocation?: { lat: number; lng: number };
  onRequestLocationPermission?: () => void;
  userProfile?: { name: string; avatar: { color: string; icon: string | null } };
}

// 计算时间差
const getTimeDiff = (lastUpdate: string): string => {
    try {
        if (!lastUpdate || lastUpdate === 'Just now') return 'Just now';
        const now = new Date();
        const [month, day, hour, minute] = lastUpdate.split(/[-\s:]/).map(Number);
        if ([month, day, hour, minute].some(Number.isNaN)) return lastUpdate;
        const updateTime = new Date(now.getFullYear(), month - 1, day, hour, minute);
        const diffMs = now.getTime() - updateTime.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);
        
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins} min ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } catch {
        return 'Unknown';
    }
};

const MapView: React.FC<MapViewProps> = ({ 
    trackers = [], 
    onBack, 
    onSelectDevice, 
    onInviteFriend,
    onPhoneNumberLocation,
    onSOS, 
    onHelp,
    onNavigateToManageTracker,
    hasNotificationPermission = false,
    onRequestNotificationPermission,
    hasLocationPermission = false,
    userLocation,
    onRequestLocationPermission,
    userProfile
}) => {
  const [showMapLayers, setShowMapLayers] = useState(false);
  const [mapType, setMapType] = useState<'light' | 'dark' | 'satellite'>('light');
  const [selectedTracker, setSelectedTracker] = useState<TrackerData | null>(null);
  const [prevTracker, setPrevTracker] = useState<TrackerData | null>(null);
  const [isSwitching, setIsSwitching] = useState(false);
  const [infoAnchor, setInfoAnchor] = useState<{ x: number; y: number } | null>(null);
  const [mapCenter, setMapCenter] = useState<{ x: number; y: number; topPercent: number } | null>(null);
  const [isUserCentered, setIsUserCentered] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [showPhoneNumberLocationNudge, setShowPhoneNumberLocationNudge] = useState(true);
  const [phoneSearch, setPhoneSearch] = useState('');

  // Bottom Sheet State
  const [sheetMode, setSheetMode] = useState<'min' | 'half' | 'full'>('half');
  const startY = useRef<number | null>(null);
  const isDragging = useRef(false);

  const handlePhoneNumberLocationClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setShowPhoneNumberLocationNudge(false);
      onPhoneNumberLocation?.();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
      startY.current = e.touches[0].clientY;
      isDragging.current = false;
  };

  const handleTouchMove = () => {
      isDragging.current = true;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
      if (startY.current === null) return;
      const endY = e.changedTouches[0].clientY;
      const diff = startY.current - endY;
      const threshold = 30;
      
      if (Math.abs(diff) > threshold) {
          closeTrackerInfo();
          if (diff > 0) { 
              setSheetMode(prev => prev === 'min' ? 'half' : 'full');
          } else { 
              setSheetMode(prev => prev === 'full' ? 'half' : 'min');
          }
          isDragging.current = true;
      }
      startY.current = null;
  };

  const toggleSheet = () => {
      if (!isDragging.current) {
         closeTrackerInfo();
         setSheetMode(prev => prev === 'min' ? 'half' : prev === 'half' ? 'full' : 'min');
      }
  };

  const handleBackdropClick = () => {
      if (sheetMode === 'full') setSheetMode('half');
  };

  const updateCenter = useCallback((withInfoAnchor = false) => {
      const rect = mapContainerRef.current?.getBoundingClientRect();
      if (!rect) {
          const viewportWidth = window.innerWidth;
          const viewportHeight = window.innerHeight;
          if (withInfoAnchor) {
              setInfoAnchor({ x: viewportWidth / 2, y: viewportHeight / 2 });
          }
          setMapCenter({ x: viewportWidth / 2, y: viewportHeight / 2, topPercent: 50 });
          return;
      }
      const containerHeight = rect.height;
      const sheetHeight = sheetMode === 'min' ? 160 : sheetMode === 'half' ? containerHeight * 0.45 : containerHeight * 0.92;
      const visibleHeight = Math.max(containerHeight - sheetHeight, 0);
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + visibleHeight / 2;
      const topPercent = containerHeight > 0 ? (visibleHeight / 2 / containerHeight) * 100 : 50;
      if (withInfoAnchor) {
          setInfoAnchor({ x: centerX, y: centerY });
      }
      setMapCenter({ x: centerX, y: centerY, topPercent });
  }, [sheetMode]);

  const handleMarkerClick = (tracker: TrackerData, e: React.MouseEvent) => {
      e.stopPropagation();
      setSheetMode('min');
      
      // 如果点击的是已选中的头像，不做任何操作
      if (selectedTracker?.id === tracker.id) {
          return;
      }
      
      // 如果已经有选中的头像，先记录之前的，然后切换
      if (selectedTracker) {
          setPrevTracker(selectedTracker);
          setIsSwitching(true);
          
          // 短暂延迟后开始显示新头像的动画
          setTimeout(() => {
              setSelectedTracker(tracker);
              updateCenter(true);
              setTimeout(() => {
                  setIsSwitching(false);
                  setPrevTracker(null);
              }, 50);
          }, 150);
      } else {
          // 第一次点击，直接显示
          setSelectedTracker(tracker);
          updateCenter(true);
      }
  };

  // 处理导航
  const handleNavigate = () => {
      if (selectedTracker?.lat && selectedTracker?.lng) {
          const url = `https://maps.google.com/?q=${selectedTracker.lat},${selectedTracker.lng}`;
          window.open(url, '_blank');
      }
  };

  // 关闭卡片
  const closeTrackerInfo = () => {
      setSelectedTracker(null);
      setInfoAnchor(null);
      setMapCenter(null);
  };

  // 点击地图其他地方关闭卡片
  const handleMapClick = () => {
      setSelectedTracker(null);
      setInfoAnchor(null);
      setMapCenter(null);
  };

  useEffect(() => {
      if (!selectedTracker) return;
      updateCenter(true);
      const handleResize = () => updateCenter();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
  }, [selectedTracker, updateCenter]);

  useEffect(() => {
      updateCenter();
  }, [sheetMode, updateCenter]);

  return (
    <div ref={mapContainerRef} className="family-map circle-theme h-full flex flex-col relative overflow-hidden" onClick={handleMapClick}>
      {/* Map Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
         {mapType !== 'satellite' && (
            <div className={`family-map-art ${mapType === 'dark' ? 'is-dark' : ''}`} aria-hidden="true" />
         )}
         
         {mapType === 'satellite' && (
             <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                className="absolute inset-0 w-full h-full object-cover opacity-100"
                alt="Satellite"
             />
         )}
      </div>

      {/* Top Controls */}
      <div className="family-map-controls absolute top-0 left-0 right-0 z-20 px-4 pt-5 flex flex-col gap-4">
        {/* Header Row */}
        <div className="flex justify-between items-center relative">
            <div className="flex items-center gap-3">
              <button 
                onClick={(e) => { e.stopPropagation(); onBack(); }}
                aria-label="Back to home"
                className="circle-icon-button"
              >
                <ArrowLeft size={19} />
              </button>
              <h1 className="family-map-title">Family map</h1>
            </div>
            <div className="w-9 h-9 flex items-center justify-center">
              {!hasNotificationPermission && onRequestNotificationPermission && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRequestNotificationPermission();
                  }}
                  aria-label="Enable notification permission"
                  title="Enable notification permission"
                  className="circle-icon-button relative active:scale-95 transition-transform"
                >
                  <Bell size={19} strokeWidth={2.3} className="notification-shake" />
                </button>
              )}
            </div>
        </div>

        {/* Floating Action Buttons (Left Side) */}
        <div className="absolute top-20 left-4 flex flex-col gap-3">
             {/* SOS Button */}
            <button 
                onClick={(e) => { e.stopPropagation(); if (onSOS) onSOS(); }}
                className="family-map-sos active:scale-95 transition-transform"
            >
                <span className="font-black text-xs">SOS</span>
            </button>
        </div>

        {/* Floating Action Buttons (Right Side) */}
        <div className="absolute top-20 right-4 flex flex-col gap-2">
             {/* Location Button */}
             <button 
                onClick={(e) => {
                    e.stopPropagation();
                    setIsUserCentered(true);
                    updateCenter();
                }}
                className="family-map-tool active:scale-95 transition-transform"
             >
                <Crosshair size={20} className="stroke-[1.5]" />
             </button>
             <button 
                onClick={(e) => { e.stopPropagation(); setShowMapLayers(true); }}
                className="family-map-tool active:scale-95 transition-transform"
            >
                <MapIcon size={24} />
            </button>
             <button 
                onClick={(e) => { e.stopPropagation(); if (onHelp) onHelp(); }}
                className="family-map-tool active:scale-95 transition-transform"
             >
                <HelpCircle size={24} />
            </button>
        </div>
      </div>

      {/* Map Markers & FABs */}
      <div className={`absolute inset-0 pointer-events-none ${selectedTracker ? 'z-40' : 'z-10'}`}>
         {trackers.map((tracker, idx) => {
             const latRange = { min: 20, max: 55 };
             const lngRange = { min: -130, max: -60 };
             
             let topPercent = 50;
             let leftPercent = 50;
             
             if (tracker.lat && tracker.lng) {
                 topPercent = ((latRange.max - tracker.lat) / (latRange.max - latRange.min)) * 100;
                 leftPercent = ((tracker.lng - lngRange.min) / (lngRange.max - lngRange.min)) * 100;
             } else {
                 topPercent = 30 + (idx * 20);
                 leftPercent = 25 + (idx * 25);
             }
             
             const offsetStep = 6;
             const offsetX = ((idx % 3) - 1) * offsetStep;
             const offsetY = ((Math.floor(idx / 3) % 3) - 1) * offsetStep;
             topPercent = Math.max(17, Math.min(sheetMode === 'min' ? 78 : 30, topPercent + offsetY));
             leftPercent = Math.max(12, Math.min(88, leftPercent + offsetX));
             
             const topPos = `${topPercent}%`;
             const leftPos = `${leftPercent}%`;
             const isSelected = selectedTracker?.id === tracker.id;
             const displayTop = topPos;
             const displayLeft = leftPos;
             
             return (
                <div 
                    key={tracker.id}
                    data-marker-id={tracker.id}
                    style={{ 
                        top: displayTop, 
                        left: displayLeft,
                        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                    onClick={(e) => handleMarkerClick(tracker, e)}
                    className="family-map-marker absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto cursor-pointer"
                >
                    {/* Avatar Marker */}
                    <div 
                        className={`family-map-marker-avatar w-12 h-12 rounded-full border-[3px] border-white shadow-2xl flex items-center justify-center z-10 relative transition-all duration-300 ${isSelected ? 'scale-110' : 'hover:-translate-y-1'}`}
                    >
                        <span className="text-white text-lg font-bold">{tracker.initial}</span>
                    </div>
                    <div className="family-map-marker-tail"></div>
                    <div className={`w-8 h-1.5 bg-blue-900/10 blur-sm rounded-full mt-1.5 transition-opacity duration-300 ${isSelected ? 'opacity-50' : 'opacity-100'}`}></div>
                </div>
             );
         })}
         
        {/* User's Own Avatar */}
        {(() => {
            if (hasLocationPermission && userLocation) {
                const latRange = { min: 20, max: 55 };
                const lngRange = { min: -130, max: -60 };
                
                const topPercent = ((latRange.max - userLocation.lat) / (latRange.max - latRange.min)) * 100;
                const leftPercent = ((userLocation.lng - lngRange.min) / (lngRange.max - lngRange.min)) * 100;
                const clampedTop = Math.max(17, Math.min(sheetMode === 'min' ? 78 : 30, topPercent));
                const clampedLeft = Math.max(12, Math.min(88, leftPercent));
                
                const centerTop = mapCenter ? `${mapCenter.topPercent}%` : '50%';
                const displayTop = isUserCentered ? centerTop : `${clampedTop}%`;
                const displayLeft = isUserCentered ? '50%' : `${clampedLeft}%`;
                
                return (
                    <div 
                        data-marker-id="__user__"
                        style={{ 
                            top: displayTop, 
                            left: displayLeft,
                            transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                        }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto cursor-pointer"
                    >
                        <div 
                            className="family-map-self-avatar w-14 h-14 rounded-full border-[4px] shadow-2xl flex items-center justify-center z-10 relative transition-all duration-300"
                        >
                            <span className="text-white text-lg font-bold">{userProfile?.name ? userProfile.name[0] : 'U'}</span>
                            <div className="absolute -bottom-1 -right-1 px-1.5 h-[16px] rounded-full bg-white border border-blue-200 text-[9px] font-extrabold text-blue-600 flex items-center justify-center shadow-sm">
                                You
                            </div>
                        </div>
                        <div className="family-map-marker-tail is-self"></div>
                        <div className="w-10 h-2 bg-blue-900/10 blur-sm rounded-full mt-2"></div>
                    </div>
                );
            }
            
            return (
                <div 
                    data-marker-id="__user__"
                    style={{
                        top: mapCenter ? `${mapCenter.topPercent}%` : '28%',
                        left: '50%',
                        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto cursor-pointer"
                >
                    <div 
                        onClick={() => onRequestLocationPermission?.()}
                        className="family-map-self-avatar is-limited w-14 h-14 rounded-full border-[4px] shadow-2xl flex items-center justify-center z-10 relative transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                        <span className="text-white text-lg font-bold">{userProfile?.name ? userProfile.name[0] : 'U'}</span>
                        <div className="absolute -bottom-1 -right-1 px-1.5 h-[16px] rounded-full bg-white border border-slate-200 text-[9px] font-extrabold text-slate-600 flex items-center justify-center shadow-sm">
                            You
                        </div>
                    </div>
                    <div className="family-map-marker-tail is-self"></div>
                    <div className="w-10 h-2 bg-gray-900/10 blur-sm rounded-full mt-2"></div>
                </div>
            );
        })()}
         
         
         {selectedTracker && infoAnchor && (
            <div
                className="family-map-info absolute z-50 w-[300px] max-w-[calc(100%-32px)] p-3 pointer-events-auto"
                style={{ 
                    left: '50%',
                    bottom: onNavigateToManageTracker ? 240 : 172,
                    transform: 'translateX(-50%)'
                }}
                onClick={e => e.stopPropagation()}
            >
                <button 
                    type="button"
                    onClick={closeTrackerInfo}
                    aria-label="Close person card"
                    className="family-map-info-close absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center active:scale-95 transition-transform"
                >
                    <X size={14} />
                </button>
                
                <div className="flex items-center gap-2.5 pr-6">
                    <div className="family-map-person-avatar w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-sm font-bold">{selectedTracker.initial}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="family-map-info-name truncate">{selectedTracker.name}</h4>
                        <div className="family-map-info-status flex items-center gap-1 mt-0.5">
                            <span className={`family-map-info-status-dot ${selectedTracker.permissions?.location === false || selectedTracker.lastUpdate === 'Waiting' ? 'is-unavailable' : ''}`} />
                            <span>{selectedTracker.permissions?.location === false || selectedTracker.lastUpdate === 'Waiting' ? 'Location unavailable' : 'Sharing location'}</span>
                        </div>
                    </div>
                    <span className="family-map-info-battery flex items-center gap-0.5 text-xs font-semibold"><Battery size={15} />{selectedTracker.battery}%</span>
                </div>
                
                <div className="family-map-info-place mt-2 flex items-center gap-1.5 min-w-0">
                    <MapPin size={15} className="family-map-info-icon flex-shrink-0" />
                    <p className="truncate text-[12px]">{selectedTracker.address || 'Location not available yet'}</p>
                </div>
                
                <div className="family-map-info-footer mt-2.5 pt-2.5 flex items-center gap-2">
                    <span className="family-map-info-time flex-1 min-w-0 truncate text-[11px]">Updated {getTimeDiff(selectedTracker.lastUpdate).toLowerCase()}</span>
                    <button
                        type="button"
                        onClick={handleNavigate}
                        disabled={selectedTracker.lat == null || selectedTracker.lng == null}
                        aria-label={`Directions to ${selectedTracker.name}`}
                        title="Directions"
                        className="family-map-info-navigate h-8 w-8 rounded-lg flex items-center justify-center active:scale-95 disabled:opacity-40"
                    >
                        <Navigation size={16} />
                    </button>
                    <button
                        type="button"
                        onClick={() => { onSelectDevice?.(selectedTracker); closeTrackerInfo(); }}
                        className="family-map-info-primary h-8 px-3 rounded-lg font-bold text-[12px] flex items-center justify-center gap-1.5 active:scale-[0.98]"
                    >
                        <FileText size={14} />
                        <span>View details</span>
                    </button>
                </div>
                
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-0.5">
                    <div className="w-2 h-2 bg-white rotate-45 shadow-sm"></div>
                </div>
            </div>
         )}


      </div>

      {sheetMode === 'full' && (
          <div className="absolute inset-0 z-20" onClick={handleBackdropClick}></div>
      )}

      <div 
         className={`family-map-sheet absolute ${onNavigateToManageTracker ? 'bottom-[68px]' : 'bottom-0'} left-0 right-0 z-30 flex flex-col transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1) ${
             sheetMode === 'min' ? 'h-[160px]' : 
             sheetMode === 'half' ? 'h-[calc(100%-338px)]' : 'h-[92%]'
         }`}
         onClick={(e) => e.stopPropagation()}
      >
         {showPhoneNumberLocationNudge && onPhoneNumberLocation && (
           <div className="shrink-0 px-4 pt-3 pb-2">
             <div className="relative rounded-2xl border border-slate-100 bg-slate-50 p-2 shadow-sm">
               <button
                 type="button"
                 aria-label="Close phone search"
                 title="Close"
                 onClick={(event) => {
                   event.stopPropagation();
                   setShowPhoneNumberLocationNudge(false);
                 }}
                 className="absolute right-1.5 top-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-400 hover:bg-slate-300"
               >
                 <X size={12} strokeWidth={2.5} />
               </button>
               <div className="flex h-11 items-center gap-2 rounded-xl bg-white p-1.5">
                 <button type="button" className="flex h-full shrink-0 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-slate-700">
                   +86 <ChevronDown size={13} />
                 </button>
                 <div className="h-6 w-px bg-slate-200" />
                 <Phone size={16} className="shrink-0 text-slate-400" />
                 <input
                   type="tel"
                   value={phoneSearch}
                   onChange={(event) => setPhoneSearch(event.target.value)}
                   onClick={(event) => event.stopPropagation()}
                   placeholder="Find by phone"
                   className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                 />
                 <button
                   type="button"
                   onClick={handlePhoneNumberLocationClick}
                   className="h-9 shrink-0 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white active:scale-95"
                 >
                   Find
                 </button>
               </div>
             </div>
           </div>
         )}

         <div 
            className="flex-shrink-0 cursor-grab active:cursor-grabbing"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={toggleSheet}
         >
             <div className="w-full h-8 flex items-center justify-center">
                <div className="family-map-grab w-10 h-1 rounded-full"></div>
             </div>

             <div className="px-5 mb-3 flex items-center justify-between gap-3">
                 <div>
                   <span className="circle-kicker">SHARED LOCATIONS</span>
                   <h2 className="family-map-people-title">People <small>({trackers.length})</small></h2>
                 </div>
                 <button
                   type="button"
                   aria-label="Add friend"
                   title="Add friend"
                   onClick={(event) => {
                     event.stopPropagation();
                     onInviteFriend();
                   }}
                   className="family-map-manage-button active:scale-95 transition-transform"
                 >
                   <Plus size={20} strokeWidth={2.5} />
                 </button>
             </div>
             
             <div className="w-full h-px bg-[var(--circle-line)] mb-0"></div>
         </div>

         <div className={`flex-1 overflow-y-auto min-h-0 px-4 pb-4 transition-opacity duration-300 ${sheetMode === 'min' ? 'opacity-0 pointer-events-none invisible' : 'opacity-100 visible'}`}>
            {trackers.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full pb-4 animate-in fade-in zoom-in-95">
                    <div className="relative w-24 h-24 mb-4">
                        <div className="absolute inset-0 bg-blue-50 rounded-full animate-ping opacity-75 duration-[3000ms]"></div>
                        <div className="absolute inset-2 bg-white rounded-full border-2 border-blue-100 flex items-center justify-center z-10">
                            <Radar size={40} className="text-blue-300 animate-[spin_4s_linear_infinite]" />
                        </div>
                    </div>
                    <p className="text-slate-800 font-bold text-lg mb-1">No shared locations</p>
                    <p className="text-slate-400 text-xs text-center max-w-[200px] mb-6">
                        Open Friends to manage who appears on this map.
                    </p>
                </div>
            ) : (
               <div className="family-map-people-list pb-4 pt-2">
                   {trackers.map(tracker => (
                       <div 
                         key={tracker.id}
                         className="family-map-person-row flex items-start gap-3 group cursor-pointer transition-colors"
                         role="button"
                         tabIndex={0}
                         aria-label={`View ${tracker.name}'s details`}
                         onClick={(e) => {
                             e.stopPropagation();
                             onSelectDevice?.(tracker);
                         }}
                         onKeyDown={(e) => {
                             if (e.key === 'Enter' || e.key === ' ') {
                                 e.preventDefault();
                                 onSelectDevice?.(tracker);
                             }
                         }}
                       >
                            <div className="relative">
                                <div className="family-map-person-avatar w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-bold transition-all duration-500">
                                   {tracker.initial}
                                </div>
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-600 flex items-center gap-1 border border-slate-100 shadow-sm whitespace-nowrap">
                                   <div className="w-2.5 h-1.5 border border-slate-400 rounded-[1px] relative">
                                        <div className="absolute top-0 bottom-0 left-0 bg-blue-500" style={{width: `${tracker.battery}%`}}></div>
                                   </div>
                                   {tracker.battery}%
                                </div>
                                {/* Online Status Indicator */}
                                <div className={`absolute top-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${(tracker.isOnline || tracker.lastUpdate === 'Just now') ? 'bg-blue-500' : 'bg-slate-300'}`}></div>
                            </div>
    
                            <div className="flex-1 pt-0.5 min-w-0">
                                <div className="flex justify-between items-start gap-2">
                                    <h3 className="font-bold text-slate-900 text-lg truncate pr-2 flex items-center gap-2">
                                      <span>{tracker.name}</span>
                                    </h3>
                                    <div className="flex items-center gap-2 shrink-0">
                                      <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">
                                        {getTimeDiff(tracker.lastUpdate)}
                                      </span>
                                    </div>
                                </div>
                                
                                {/* Permission Warnings */}
                                {tracker.permissions && !tracker.permissions.location ? (
                                    <div className="mt-1 flex items-center gap-1.5 text-blue-500 font-bold text-[10px] animate-in slide-in-from-left-2 duration-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                        Location disabled - Tap to remind
                                    </div>
                                ) : tracker.permissions && !tracker.permissions.background ? (
                                    <div className="mt-1 flex items-center gap-1.5 text-orange-500 font-bold text-[10px] animate-in slide-in-from-left-2 duration-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                                        Background location off - Tap to remind
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between gap-3 mt-1">
                                      <p className="text-slate-500 text-xs font-semibold truncate">
                                         {tracker.address}
                                      </p>
                                    </div>
                                )}
                                
                            </div>
                       </div>
                   ))}
               </div>
            )}
         </div>

      </div>

      <MapLayersDialog 
         isOpen={showMapLayers} 
         onClose={() => setShowMapLayers(false)}
         selectedLayer={mapType}
         onSelectLayer={(type) => setMapType(type)}
      />

      {onNavigateToManageTracker && <MapFriendsTabs active="map" onFriends={onNavigateToManageTracker} overlay />}
    </div>
  );
};

export default MapView;

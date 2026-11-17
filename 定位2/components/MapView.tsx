import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ArrowLeft, Map as MapIcon, HelpCircle, Crosshair, Phone, ChevronRight, ChevronDown, Plus, Radar, Navigation, Clock, MapPin, X, Ruler, Users, Bell, FileText } from 'lucide-react';
import AddTrackerDialog from './AddTrackerDialog';
import MapLayersDialog from './MapLayersDialog';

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
  onActivateTracker?: (tracker: TrackerData) => void;
  onAddTracker?: () => void;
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

const toRadians = (deg: number) => (deg * Math.PI) / 180;

const haversineKm = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const R = 6371;
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
};

const FALLBACK_USER_LOCATION = { lat: 34.0522, lng: -118.2437 };

const MapView: React.FC<MapViewProps> = ({ 
    trackers = [], 
    onBack, 
    onSelectDevice, 
    onActivateTracker,
    onAddTracker, 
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
  const [showAddTracker, setShowAddTracker] = useState(false);
  const [showMapLayers, setShowMapLayers] = useState(false);
  const [mapType, setMapType] = useState<'light' | 'dark' | 'satellite'>('light');
  const [selectedTracker, setSelectedTracker] = useState<TrackerData | null>(null);
  const [prevTracker, setPrevTracker] = useState<TrackerData | null>(null);
  const [isSwitching, setIsSwitching] = useState(false);
  const [infoAnchor, setInfoAnchor] = useState<{ x: number; y: number } | null>(null);
  const [mapCenter, setMapCenter] = useState<{ x: number; y: number; topPercent: number } | null>(null);
  const [isUserCentered, setIsUserCentered] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [isDistanceActive, setIsDistanceActive] = useState(false);
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [distanceLine, setDistanceLine] = useState<{ x1: number; y1: number; x2: number; y2: number; label: string; labelX: number; labelY: number; labelW: number } | null>(null);
  const [showPhoneNumberLocationNudge, setShowPhoneNumberLocationNudge] = useState(true);
  const [phoneSearch, setPhoneSearch] = useState('');
  const mapBgSrc = `/asset/${encodeURIComponent('地图1 1.png')}`;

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
      setIsDistanceActive(false);
      setDistanceKm(null);
      setDistanceLine(null);
      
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

  const handleDistance = () => {
      if (selectedTracker?.lat == null || selectedTracker?.lng == null) return;
      const base = userLocation ?? FALLBACK_USER_LOCATION;
      const km = haversineKm({ lat: base.lat, lng: base.lng }, { lat: selectedTracker.lat, lng: selectedTracker.lng });
      setIsDistanceActive(prev => {
          const next = !prev;
          if (next) setDistanceKm(km);
          else {
              setDistanceKm(null);
              setDistanceLine(null);
          }
          return next;
      });
  };

  // 关闭卡片
  const closeTrackerInfo = () => {
      setSelectedTracker(null);
      setInfoAnchor(null);
      setMapCenter(null);
      setIsDistanceActive(false);
      setDistanceKm(null);
      setDistanceLine(null);
  };

  // 点击地图其他地方关闭卡片
  const handleMapClick = () => {
      setSelectedTracker(null);
      setInfoAnchor(null);
      setMapCenter(null);
      setIsDistanceActive(false);
      setDistanceKm(null);
      setDistanceLine(null);
  };

  useEffect(() => {
      if (!isDistanceActive) return;
      if (!selectedTracker) return;
      if (selectedTracker.lat == null || selectedTracker.lng == null) return;
      if (!mapContainerRef.current) return;

      let raf = 0;
      const update = () => {
          const container = mapContainerRef.current;
          if (!container) return;
          const containerRect = container.getBoundingClientRect();
          const fromEl = container.querySelector('[data-marker-id="__user__"]') as HTMLElement | null;
          const toEl = container.querySelector(`[data-marker-id="${selectedTracker.id}"]`) as HTMLElement | null;
          if (!fromEl || !toEl) return;
          const a = fromEl.getBoundingClientRect();
          const b = toEl.getBoundingClientRect();
          const x1 = a.left + a.width / 2 - containerRect.left;
          const y1 = a.top + a.height / 2 - containerRect.top;
          const x2 = b.left + b.width / 2 - containerRect.left;
          const y2 = b.top + b.height / 2 - containerRect.top;

          const base = userLocation ?? FALLBACK_USER_LOCATION;
          const km = distanceKm ?? haversineKm({ lat: base.lat, lng: base.lng }, { lat: selectedTracker.lat, lng: selectedTracker.lng });
          const label = `${km.toFixed(1)} km`;
          const labelW = Math.max(64, label.length * 7 + 20);
          const labelX = (x1 + x2) / 2;
          const labelY = (y1 + y2) / 2 - 16;
          setDistanceLine({ x1, y1, x2, y2, label, labelX, labelY, labelW });
      };

      const tick = () => {
          update();
          raf = window.requestAnimationFrame(tick);
      };

      raf = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(raf);
  }, [distanceKm, isDistanceActive, selectedTracker, userLocation]);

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
    <div ref={mapContainerRef} className="h-full flex flex-col relative bg-slate-100 font-sans overflow-hidden" onClick={handleMapClick}>
      {/* Map Background */}
      <div className="absolute inset-0 z-0 bg-[#fdf4ff] overflow-hidden">
         {mapType !== 'satellite' && (
            <img
              src={mapBgSrc}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${mapType === 'dark' ? 'opacity-20' : 'opacity-100'}`}
              alt=""
            />
         )}
         <div className={`absolute inset-0 bg-[#0f172a] transition-opacity duration-500 ${mapType === 'dark' ? 'opacity-70' : 'opacity-0'}`}></div>
         
         {mapType === 'satellite' && (
             <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                className="absolute inset-0 w-full h-full object-cover opacity-100"
                alt="Satellite"
             />
         )}
      </div>

      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 z-20 px-5 pt-6 flex flex-col gap-4">
        {/* Header Row */}
        <div className="flex justify-between items-center relative">
            <button 
              onClick={(e) => { e.stopPropagation(); onBack(); }}
              className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform shadow-sm"
            >
              <ArrowLeft size={24} />
            </button>
            
            {/* Title */}
            <h1 className="text-lg font-extrabold text-slate-800 absolute left-1/2 -translate-x-1/2">
                Map Tracker
            </h1>
            
            <div className="w-10 h-10 flex items-center justify-center">
              {!hasNotificationPermission && onRequestNotificationPermission && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRequestNotificationPermission();
                  }}
                  aria-label="Enable notification permission"
                  title="Enable notification permission"
                  className="relative w-10 h-10 text-sky-600 flex items-center justify-center drop-shadow-[0_2px_5px_rgba(192,38,211,0.35)] active:scale-95 transition-transform"
                >
                  <Bell size={24} strokeWidth={2.4} className="notification-shake" />
                </button>
              )}
            </div>
        </div>

        {/* Floating Action Buttons (Left Side) */}
        <div className="absolute top-20 left-5 flex flex-col gap-3">
             {/* SOS Button */}
            <button 
                onClick={(e) => { e.stopPropagation(); if (onSOS) onSOS(); }}
                className="w-11 h-11 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-[10px] active:scale-95 transition-transform shadow-lg shadow-red-600/35 border-2 border-red-300"
            >
                <span className="font-black text-xs">SOS</span>
            </button>
        </div>

        {/* Floating Action Buttons (Right Side) */}
        <div className="absolute top-20 right-5 flex flex-col gap-3">
             {/* Location Button */}
             <button 
                onClick={(e) => {
                    e.stopPropagation();
                    setIsUserCentered(true);
                    updateCenter();
                }}
                className="w-11 h-11 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform shadow-sm border border-white/50"
             >
                <Crosshair size={20} className="stroke-[1.5]" />
             </button>
             <button 
                onClick={(e) => { e.stopPropagation(); setShowMapLayers(true); }}
                className="w-11 h-11 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform hover:text-blue-600 shadow-sm border border-white/50"
            >
                <MapIcon size={24} />
            </button>
             <button 
                onClick={(e) => { e.stopPropagation(); if (onHelp) onHelp(); }}
                className="w-11 h-11 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-700 active:scale-95 transition-transform hover:text-blue-600 shadow-sm border border-white/50"
             >
                <HelpCircle size={24} />
            </button>
        </div>
      </div>

      {/* Map Markers & FABs */}
      <div className="absolute inset-0 z-10 pointer-events-none">
         {distanceLine && (
            <svg className="absolute inset-0 z-[12] pointer-events-none" width="100%" height="100%">
                <line
                    x1={distanceLine.x1}
                    y1={distanceLine.y1}
                    x2={distanceLine.x2}
                    y2={distanceLine.y2}
                    stroke="rgba(168, 85, 247, 0.95)"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                />
                <g>
                    <rect
                        x={distanceLine.labelX - distanceLine.labelW / 2}
                        y={distanceLine.labelY - 12}
                        width={distanceLine.labelW}
                        height={24}
                        rx={12}
                        fill="rgba(255,255,255,0.92)"
                        stroke="rgba(226, 232, 240, 1)"
                    />
                    <text
                        x={distanceLine.labelX}
                        y={distanceLine.labelY + 4}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="700"
                        fill="rgba(71, 85, 105, 1)"
                    >
                        {distanceLine.label}
                    </text>
                </g>
            </svg>
         )}
         
         {trackers.map((tracker, idx) => {
             if (tracker.isDemo && !tracker.isActivated) return null;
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
             topPercent = Math.max(12, Math.min(88, topPercent + offsetY));
             leftPercent = Math.max(12, Math.min(88, leftPercent + offsetX));
             
             const topPos = `${topPercent}%`;
             const leftPos = `${leftPercent}%`;
             const isSelected = selectedTracker?.id === tracker.id;
            const displayTop = isSelected && mapCenter ? `${mapCenter.topPercent}%` : topPos;
             const displayLeft = isSelected ? '50%' : leftPos;
             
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
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto cursor-pointer"
                >
                    {/* Avatar Marker */}
                    <div 
                        className={`w-12 h-12 rounded-full border-[3px] border-white shadow-2xl flex items-center justify-center z-10 relative bg-gradient-to-br ${tracker.color} transition-all duration-300 ${tracker.isDemo && tracker.isActivated ? 'animate-[bounce_0.8s_ease-out]' : ''} ${isSelected ? 'scale-110 shadow-blue-500/30' : 'hover:-translate-y-1'}`}
                        style={{
                            boxShadow: isSelected ? '0 0 20px rgba(168, 85, 247, 0.4)' : undefined
                        }}
                    >
                        {tracker.isDemo && tracker.isActivated && <div className="absolute inset-[-9px] rounded-full border-2 border-blue-400/50 animate-ping pointer-events-none"></div>}
                        <span className="text-white text-lg font-bold">{tracker.initial}</span>
                    </div>
                    <div 
                        className={`w-3 h-3 rotate-45 -mt-2 border-r-[2px] border-b-[2px] border-white z-0 rounded-sm bg-gradient-to-br ${tracker.color} transition-all duration-300 ${isSelected ? 'scale-110' : ''}`}
                    ></div>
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
                const clampedTop = Math.max(12, Math.min(88, topPercent));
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
                            className="w-14 h-14 rounded-full border-[4px] border-blue-500 shadow-2xl flex items-center justify-center z-10 relative bg-gradient-to-br from-blue-500 to-cyan-500 transition-all duration-300"
                            style={{ boxShadow: '0 0 24px rgba(59, 130, 246, 0.6)' }}
                        >
                            <span className="text-white text-lg font-bold">{userProfile?.name ? userProfile.name[0] : 'U'}</span>
                            <div className="absolute -bottom-1 -right-1 px-1.5 h-[16px] rounded-full bg-white border border-blue-200 text-[9px] font-extrabold text-blue-600 flex items-center justify-center shadow-sm">
                                You
                            </div>
                        </div>
                        <div className="w-4 h-4 rotate-45 -mt-2 border-r-[3px] border-b-[3px] border-blue-500 z-0 rounded-sm bg-gradient-to-br from-blue-500 to-cyan-500"></div>
                        <div className="w-10 h-2 bg-blue-900/10 blur-sm rounded-full mt-2"></div>
                    </div>
                );
            }
            
            return (
                <div 
                    data-marker-id="__user__"
                    style={{
                        top: mapCenter ? `${mapCenter.topPercent}%` : '50%',
                        left: '50%',
                        transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-auto cursor-pointer"
                >
                    <div 
                        onClick={() => onRequestLocationPermission?.()}
                        className="w-14 h-14 rounded-full border-[4px] border-gray-400 shadow-2xl flex items-center justify-center z-10 relative bg-gradient-to-br from-gray-400 to-gray-600 transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                        <span className="text-white text-lg font-bold">{userProfile?.name ? userProfile.name[0] : 'U'}</span>
                        <div className="absolute -bottom-1 -right-1 px-1.5 h-[16px] rounded-full bg-white border border-slate-200 text-[9px] font-extrabold text-slate-600 flex items-center justify-center shadow-sm">
                            You
                        </div>
                    </div>
                    <div className="w-4 h-4 rotate-45 -mt-2 border-r-[3px] border-b-[3px] border-gray-400 z-0 rounded-sm bg-gradient-to-br from-gray-400 to-gray-600"></div>
                    <div className="w-10 h-2 bg-gray-900/10 blur-sm rounded-full mt-2"></div>
                    <div className="mt-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 text-center shadow-lg">
                        <p className="text-xs text-gray-600 mb-1">Location accuracy is limited</p>
                        <button 
                            onClick={() => onRequestLocationPermission?.()}
                            className="text-xs text-blue-600 font-medium hover:underline"
                        >
                            Enable Location
                        </button>
                    </div>
                </div>
            );
        })()}
         
         
         {selectedTracker && infoAnchor && (
            <div
                className="fixed z-50 w-[288px] max-w-[calc(100%-32px)] bg-white rounded-[22px] p-3 shadow-2xl pointer-events-auto"
                style={{ 
                    left: infoAnchor.x, 
                    top: infoAnchor.y, 
                    transform: 'translate(-50%, -110%)',
                    animation: isSwitching 
                        ? 'cardSwitchOut 0.15s ease-in forwards, cardSwitchIn 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s forwards'
                        : 'cardSlideIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                }}
                onClick={e => e.stopPropagation()}
            >
                <style>{`
                    @keyframes cardSlideIn {
                        0% {
                            opacity: 0;
                            transform: translate(-50%, -90%) scale(0.9);
                        }
                        100% {
                            opacity: 1;
                            transform: translate(-50%, -110%) scale(1);
                        }
                    }
                    @keyframes cardSwitchOut {
                        0% {
                            opacity: 1;
                            transform: translate(-50%, -110%) scale(1);
                        }
                        100% {
                            opacity: 0;
                            transform: translate(-50%, -105%) scale(0.95);
                        }
                    }
                    @keyframes cardSwitchIn {
                        0% {
                            opacity: 0;
                            transform: translate(-50%, -115%) scale(0.95);
                        }
                        100% {
                            opacity: 1;
                            transform: translate(-50%, -110%) scale(1);
                        }
                    }
                `}</style>
                <button 
                    onClick={closeTrackerInfo}
                    className="absolute top-2 right-2 w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 active:bg-slate-200 transition-colors"
                >
                    <X size={12} />
                </button>
                
                <div className="flex items-center gap-2.5 mb-3 pr-6">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${selectedTracker.color} flex items-center justify-center flex-shrink-0 ring-3 ring-blue-50`}>
                        <span className="text-white text-base font-bold">{selectedTracker.initial}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-extrabold text-slate-900 text-base truncate">{selectedTracker.name}</h4>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <div className="w-7 h-2.5 border-2 border-emerald-500 rounded-[2px] relative">
                                <div 
                                    className="absolute inset-y-0 left-0 bg-emerald-400 rounded-[1px]" 
                                    style={{width: `${selectedTracker.battery}%`}}
                                ></div>
                            </div>
                            <span className="text-[13px] text-slate-500 font-semibold">{selectedTracker.battery}%</span>
                        </div>
                    </div>
                    <button type="button" onClick={handleNavigate} aria-label="Navigate to friend" className="w-9 h-9 rounded-full bg-[#1176ff] text-white flex items-center justify-center active:scale-95">
                        <Navigation size={18} fill="currentColor" />
                    </button>
                </div>
                
                <div className="space-y-2">
                    <div className="flex items-start gap-2.5">
                        <MapPin size={18} className="text-[#1176ff] mt-0.5 flex-shrink-0" />
                        <p className="text-[13px] text-slate-700 leading-5 line-clamp-2">{selectedTracker.address}</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Clock size={18} className="text-[#1176ff] flex-shrink-0" />
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[13px] text-slate-700">{selectedTracker.lastUpdate}</span>
                            {getTimeDiff(selectedTracker.lastUpdate) !== selectedTracker.lastUpdate && <span className="text-[13px] text-amber-500">({getTimeDiff(selectedTracker.lastUpdate)})</span>}
                        </div>
                    </div>
                </div>
                
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                        onClick={handleDistance}
                        className={`py-2.5 rounded-full font-bold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform ${isDistanceActive ? 'bg-slate-900 text-white' : 'bg-[#1176ff] text-white'}`}
                    >
                        <Ruler size={16} />
                        <span>Distance</span>
                    </button>
                    <button
                        onClick={() => { onSelectDevice?.(selectedTracker); closeTrackerInfo(); }}
                        className="py-2.5 rounded-full border-2 border-[#1176ff] bg-white text-[#1176ff] font-bold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
                    >
                        <FileText size={16} />
                        <span>Detail</span>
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
         className={`absolute ${onNavigateToManageTracker ? 'bottom-[68px]' : 'bottom-0'} left-0 right-0 z-30 bg-white rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.06)] flex flex-col transition-all duration-500 cubic-bezier(0.32, 0.72, 0, 1) ${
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

         {!hasLocationPermission && onRequestLocationPermission && (
           <div className="h-[62px] shrink-0 border-b border-amber-100 bg-[#fffaf0] px-5 flex items-center justify-between">
             <div className="flex items-center gap-2 text-amber-600">
               <MapPin size={18} strokeWidth={2.4} />
               <span className="text-[14px] font-bold">Location accuracy limited</span>
             </div>
             <button type="button" onClick={onRequestLocationPermission} className="flex items-center gap-1 text-[14px] font-bold text-blue-600 active:opacity-70">
               Enable <ChevronRight size={18} />
             </button>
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
                <div className="w-10 h-1.5 bg-slate-200 rounded-full"></div>
             </div>

             <div className="px-6 mb-3 flex items-center justify-between gap-3">
                 <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
                     Members ({trackers.length})
                 </h2>
                 <button
                   type="button"
                   aria-label="Add member"
                   title="Add member"
                   onClick={(event) => {
                     event.stopPropagation();
                     setShowAddTracker(true);
                   }}
                   className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 active:scale-95 transition-transform"
                 >
                   <Plus size={20} strokeWidth={2.5} />
                 </button>
             </div>
             
             <div className="w-full h-px bg-slate-100 mb-0"></div>
         </div>

         <div className={`flex-1 overflow-y-auto min-h-0 px-6 pb-4 transition-opacity duration-300 ${sheetMode === 'min' ? 'opacity-0 pointer-events-none invisible' : 'opacity-100 visible'}`}>
            {trackers.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full pb-4 animate-in fade-in zoom-in-95">
                    <div className="relative w-24 h-24 mb-4">
                        <div className="absolute inset-0 bg-blue-50 rounded-full animate-ping opacity-75 duration-[3000ms]"></div>
                        <div className="absolute inset-2 bg-white rounded-full border-2 border-blue-100 flex items-center justify-center z-10">
                            <Radar size={40} className="text-blue-300 animate-[spin_4s_linear_infinite]" />
                        </div>
                    </div>
                    <p className="text-slate-800 font-bold text-lg mb-1">No connections yet</p>
                    <p className="text-slate-400 text-xs text-center max-w-[200px] mb-6">
                        Connect with friends to start mutually sharing your real-time locations.
                    </p>
                </div>
            ) : (
               <div className="pb-4 pt-2">
                   {trackers.map(tracker => (
                       <div 
                         key={tracker.id}
                         className="flex items-start gap-4 py-4 border-b border-slate-100 group cursor-pointer active:bg-slate-50 transition-colors"
                         onClick={(e) => {
                             e.stopPropagation();
                             if (tracker.isDemo && !tracker.isActivated) return;
                             handleMarkerClick(tracker, e);
                         }}
                       >
                            <div className="relative">
                                <div className={`w-14 h-14 bg-gradient-to-br ${tracker.color} rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-100 transition-all duration-500 ${tracker.isDemo && !tracker.isActivated ? 'grayscale opacity-45' : ''} ${tracker.isDemo && tracker.isActivated ? 'animate-[bounce_0.8s_ease-out] ring-4 ring-blue-200' : ''}`}>
                                   {tracker.initial}
                                </div>
                                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-600 flex items-center gap-1 border border-slate-100 shadow-sm whitespace-nowrap">
                                   <div className="w-2.5 h-1.5 border border-slate-400 rounded-[1px] relative">
                                        <div className="absolute top-0 bottom-0 left-0 bg-green-500" style={{width: `${tracker.battery}%`}}></div>
                                   </div>
                                   {tracker.battery}%
                                </div>
                                {/* Online Status Indicator */}
                                <div className={`absolute top-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${(tracker.isOnline || tracker.lastUpdate === 'Just now') ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                            </div>
    
                            <div className="flex-1 pt-0.5 min-w-0">
                                <div className="flex justify-between items-start gap-2">
                                    <h3 className="font-bold text-slate-900 text-lg truncate pr-2 flex items-center gap-2">
                                      <span>{tracker.name}</span>
                                      {tracker.isDemo && <span className="text-[9px] uppercase tracking-wider font-extrabold text-blue-600 bg-blue-50 border border-blue-100 px-1.5 py-0.5 rounded-full">Demo</span>}
                                    </h3>
                                    <div className="flex items-center gap-2 shrink-0">
                                      <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">
                                        {getTimeDiff(tracker.lastUpdate)}
                                      </span>
                                      {tracker.isDemo && !tracker.isActivated ? (
                                        <button
                                          type="button"
                                          onClick={(event) => {
                                            event.stopPropagation();
                                            onActivateTracker?.(tracker);
                                          }}
                                          className="px-3 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-extrabold shadow-md shadow-blue-500/25 active:scale-95 transition-transform"
                                        >
                                          Activate
                                        </button>
                                      ) : null}
                                    </div>
                                </div>
                                
                                {/* Permission Warnings */}
                                {tracker.permissions && !tracker.permissions.location ? (
                                    <div className="mt-1 flex items-center gap-1.5 text-sky-500 font-bold text-[10px] animate-in slide-in-from-left-2 duration-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-sky-500"></div>
                                        Location disabled - Tap to remind
                                    </div>
                                ) : tracker.permissions && !tracker.permissions.background ? (
                                    <div className="mt-1 flex items-center gap-1.5 text-orange-500 font-bold text-[10px] animate-in slide-in-from-left-2 duration-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                                        Background location off - Tap to remind
                                    </div>
                                ) : tracker.isDemo && !tracker.isActivated ? (
                                    <p className="text-slate-400 text-xs font-semibold mt-1">Activate to share location</p>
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

      <AddTrackerDialog 
        isOpen={showAddTracker} 
        onClose={() => setShowAddTracker(false)} 
      />
      
      <MapLayersDialog 
         isOpen={showMapLayers} 
         onClose={() => setShowMapLayers(false)}
         selectedLayer={mapType}
         onSelectLayer={(type) => setMapType(type)}
      />

      {onNavigateToManageTracker && (
        <nav className="absolute inset-x-0 bottom-0 z-40 h-[68px] border-t border-slate-100 bg-white/95 px-4 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-md" aria-label="Map and friends navigation">
          <div className="grid h-full grid-cols-2 gap-2">
              <button type="button" className="flex min-h-[56px] flex-col items-center justify-center gap-1 text-blue-600" aria-current="page">
                  <MapPin size={22} strokeWidth={2.4} />
                  <span className="text-[11px] font-extrabold">Map</span>
              </button>
              <button type="button" onClick={onNavigateToManageTracker} className="flex min-h-[56px] flex-col items-center justify-center gap-1 text-slate-400 transition-colors hover:text-blue-600" aria-label="Open friends management">
                  <Users size={22} strokeWidth={2.2} />
                  <span className="text-[11px] font-bold">Friends</span>
              </button>
          </div>
        </nav>
      )}
    </div>
  );
};

export default MapView;

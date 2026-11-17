
import React, { useState } from 'react';
import { 
  ArrowLeft, Plus, MapPin, Home, Briefcase, Coffee, 
  GraduationCap, Trash2, Bell, BellOff, Battery, LogIn, LogOut, 
  Check, ChevronRight, UserPlus, Users, AlertCircle, X, Settings, Edit2, Search, ChevronDown, HelpCircle, MoreHorizontal,
  CheckCheck
} from 'lucide-react';

interface GeoFenceViewProps {
  onBack: () => void;
}

// Types for our data model
type ZoneType = 'home' | 'work' | 'school' | 'coffee' | 'custom';
type AlertType = 'enter' | 'leave' | 'battery';

import LocationSearchView from './LocationSearchView';
import NotificationSettingsView from './NotificationSettingsView';

declare global {
    interface Window {
        longPressTimer?: ReturnType<typeof setTimeout>;
    }
}

interface Zone {
  id: string;
  name: string;
  type: ZoneType;
  radius: number; // meters
  address: string;
  members: number[]; // IDs of friends
  alerts: AlertType[];
  isMuted?: boolean; // Local mute for this specific zone
  // Visual coordinates for the mock map (0-100%)
  visualPosition: { top: number; left: number };
}

// Mock Friends Data
const FRIENDS = [
  { id: 1, name: 'Savannah', avatar: 'S', color: 'bg-cyan-500' },
  { id: 2, name: 'John Doe', avatar: 'J', color: 'bg-blue-500' },
  { id: 3, name: 'Mom', avatar: 'M', color: 'bg-blue-500' },
];

const GeoFenceView: React.FC<GeoFenceViewProps> = ({ onBack }) => {
  // State: View Mode (List vs Wizard Steps)
  const [mode, setMode] = useState<'LIST' | 'CREATE_1' | 'CREATE_2' | 'SEARCH_LOCATION' | 'NOTIFICATIONS' | 'NOTIFICATION_SETTINGS' | 'TUTORIAL'>('LIST');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [openZoneMenuId, setOpenZoneMenuId] = useState<string | null>(null);
  
  // State: Delete Confirmation
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  
  // State: Data
  // Initialize with some mock zones for visualization
  const [zones, setZones] = useState<Zone[]>([
      {
          id: 'z1',
          name: 'Home',
          type: 'home',
          radius: 150,
          address: 'Central Park, NY',
          members: [],
          alerts: ['enter'],
          visualPosition: { top: 25, left: 30 }
      },
      {
          id: 'z2',
          name: 'Office',
          type: 'work',
          radius: 200,
          address: 'Downtown, NY',
          members: [1, 2],
          alerts: ['enter', 'leave'],
          visualPosition: { top: 55, left: 70 }
      }
  ]);
  
  // State: Notifications
  const [hasUnread, setHasUnread] = useState(true);
  const [notificationsCleared, setNotificationsCleared] = useState(false);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const MOCK_NOTIFICATIONS = [
      { id: 'n1', type: 'enter', user: 'Savannah', time: '10:42 AM', zone: 'School', isUnread: true, date: 'Today' },
      { id: 'n2', type: 'leave', user: 'John Doe', time: '08:15 AM', zone: 'Home', isUnread: false, date: 'Today' },
      { id: 'n3', type: 'enter', user: 'Mom', time: '18:30 PM', zone: 'Home', isUnread: false, date: 'Yesterday' }
  ];
  
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const toggleSelectNotification = (id: string) => {
      if (selectedNotifications.includes(id)) {
          setSelectedNotifications(selectedNotifications.filter(nId => nId !== id));
      } else {
          setSelectedNotifications([...selectedNotifications, id]);
      }
  };

  const handleLongPress = (id: string) => {
      if (!isSelectMode) {
          setIsSelectMode(true);
          setSelectedNotifications([id]);
      }
  };

  const confirmDeleteSelected = () => {
      const remaining = notifications.filter(n => !selectedNotifications.includes(n.id));
      setNotifications(remaining);
      setSelectedNotifications([]);
      setIsSelectMode(false);
      setShowDeleteConfirm(false);
      if (remaining.length === 0) {
          setNotificationsCleared(true);
      }
  };

  const toggleSelectAll = () => {
      if (selectedNotifications.length === notifications.length) {
          // Deselect all
          setSelectedNotifications([]);
      } else {
          // Select all
          setSelectedNotifications(notifications.map(n => n.id));
      }
  };
  
  // State: Form (Wizard)
  const [tempZone, setTempZone] = useState<Partial<Zone>>({
    name: '',
    type: 'custom',
    radius: 200,
    members: [],
    alerts: ['enter', 'leave']
  });

  // State: Bottom Sheet (List Mode)
  const [sheetHeight, setSheetHeight] = useState(40); // Default 40%
  const [isDragging, setIsDragging] = useState(false);
  const dragStartY = React.useRef(0);
  const dragStartHeight = React.useRef(40);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragStartY.current = e.clientY;
    dragStartHeight.current = sheetHeight;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).hasPointerCapture(e.pointerId)) {
      // Assuming a max layout container height of around 800px.
      const parentHeight = e.currentTarget.parentElement?.clientHeight || 800;
      const deltaY = dragStartY.current - e.clientY;
      const deltaPercent = (deltaY / parentHeight) * 100;
      let newHeight = dragStartHeight.current + deltaPercent;
      
      // Constrain between 25% and 75%
      newHeight = Math.max(25, Math.min(75, newHeight));
      setSheetHeight(newHeight);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      setIsDragging(false);
      // Snap to closest: 25, 40, or 75
      const closest = [25, 40, 75].reduce((prev, curr) => 
        Math.abs(curr - sheetHeight) < Math.abs(prev - sheetHeight) ? curr : prev
      );
      setSheetHeight(closest);
    }
  };

  // State: Search (Mock)
  const [searchQuery, setSearchQuery] = useState('');
  
  // --- Actions ---

  const handleStartCreate = () => {
    setEditingId(null);
    setTempZone({
        name: '',
        type: 'home', // 设置默认选中第一个图标(HOME)
        radius: 200,
        members: [],
        alerts: ['enter', 'leave'],
        address: '' // 新建时默认地址为空，强引导用户去选择
    });
    setMode('CREATE_1');
  };

  const handleEditZone = (zone: Zone) => {
    setEditingId(zone.id);
    setTempZone({ ...zone });
    setMode('CREATE_1');
  };

  const handleAddMembersToZone = (zone: Zone) => {
    setEditingId(zone.id);
    setTempZone({ ...zone });
    setMode('CREATE_2');
  };

  const handleSaveZone = () => {
    if (editingId) {
      // Update existing
      setZones(zones.map(z => z.id === editingId ? { ...tempZone, id: editingId, visualPosition: z.visualPosition, isMuted: z.isMuted } as Zone : z));
    } else {
      // Create new with RANDOM position for mock map
      const newZone: Zone = {
        id: Date.now().toString(),
        name: tempZone.name || 'Untitled Zone',
        type: tempZone.type || 'custom',
        radius: tempZone.radius || 200,
        address: tempZone.address || 'Unknown Location',
        members: tempZone.members || [],
        alerts: tempZone.alerts || [],
        isMuted: false,
        visualPosition: {
            top: 20 + Math.random() * 50, // Random between 20% and 70%
            left: 20 + Math.random() * 60  // Random between 20% and 80%
        }
      };
      setZones([...zones, newZone]);
    }
    setEditingId(null);
    setMode('LIST');
  };

  const requestDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      setZones(zones.filter(z => z.id !== deleteConfirmId));
      setDeleteConfirmId(null);
    }
  };

  const toggleMuteZone = (id: string) => {
    setZones(zones.map(z => z.id === id ? { ...z, isMuted: !z.isMuted } : z));
  };

  // --- Helper Components ---

  const getIconForType = (type: ZoneType, size = 20) => {
    switch(type) {
      case 'home': return <Home size={size} />;
      case 'work': return <Briefcase size={size} />;
      case 'school': return <GraduationCap size={size} />;
      case 'coffee': return <Coffee size={size} />;
      default: return <MapPin size={size} />;
    }
  };

  const getGradientForType = (type: ZoneType) => {
    switch(type) {
      case 'home': return 'from-emerald-400 to-emerald-600';
      case 'work': return 'from-orange-400 to-orange-600';
      case 'school': return 'from-emerald-400 to-emerald-600';
      default: return 'from-blue-400 to-cyan-600';
    }
  };

  const getColorForType = (type: ZoneType) => {
    switch(type) {
        case 'home': return 'bg-blue-500';
        case 'work': return 'bg-orange-500';
        case 'school': return 'bg-emerald-500';
        default: return 'bg-blue-500';
    }
  };

  const getBorderColorForType = (type: ZoneType) => {
      switch(type) {
          case 'home': return 'border-blue-500';
          case 'work': return 'border-orange-500';
          case 'school': return 'border-emerald-500';
          default: return 'border-blue-500';
      }
  };

  const renderWheelPicker = <T extends string | number>(
    items: Array<{ value: T; label: string }>,
    selected: T,
    onChange: (value: T) => void,
    renderLabel?: (item: { value: T; label: string }, active: boolean) => React.ReactNode
  ) => {
    const selectedIndex = Math.max(0, items.findIndex(item => item.value === selected));
    const rotate = (step: number) => {
      const nextIndex = (selectedIndex + step + items.length) % items.length;
      onChange(items[nextIndex].value);
    };
    const visibleItems = [-1, 0, 1].map(offset => items[(selectedIndex + offset + items.length) % items.length]);

    return (
      <div
        className="relative h-[112px] overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/80 px-2 py-2"
        onWheel={(event) => {
          event.preventDefault();
          rotate(event.deltaY > 0 ? 1 : -1);
        }}
      >
        <div className="pointer-events-none absolute inset-x-2 top-[38px] h-8 rounded-xl border border-blue-200 bg-blue-50/80" />
        <div className="relative z-10 flex h-[96px] flex-col items-center justify-center">
          {visibleItems.map((item, index) => {
            const active = index === 1;
            return (
              <button
                type="button"
                key={`${String(item.value)}-${index}`}
                onClick={() => onChange(item.value)}
                className={`flex h-8 w-full shrink-0 items-center justify-center rounded-xl text-sm transition-all ${active ? 'font-extrabold text-blue-600' : 'font-medium text-slate-400'}`}
              >
                {renderLabel ? renderLabel(item, active) : item.label}
              </button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-slate-50 to-transparent" />
      </div>
    );
  };

  // --- Render Views ---

  const renderMapBackground = (isLocationStep = false) => (
    <div className="absolute inset-0 z-0 bg-slate-100 overflow-hidden">
        {/* Real Map Background */}
        <div 
            className="absolute inset-0 opacity-100"
            style={{
                backgroundImage: 'url(/asset/地图1%201.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        ></div>

        {/* --- ACTIVE ZONES VISUALIZATION (Main List Only) --- */}
        {!isLocationStep && mode === 'LIST' && zones.map((zone) => {
            // Visual Scale: 100m radius = 60px visual size roughly
            const visualSize = Math.max(80, zone.radius * 0.6); 
            
            return (
                <div 
                    key={zone.id}
                    className="absolute flex flex-col items-center justify-center transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    style={{ top: `${zone.visualPosition.top}%`, left: `${zone.visualPosition.left}%` }}
                    onClick={() => handleEditZone(zone)}
                >
                    {/* Ripple/Area Effect */}
                    <div 
                        className={`absolute rounded-full opacity-20 animate-pulse ${getColorForType(zone.type)}`}
                        style={{ width: `${visualSize}px`, height: `${visualSize}px` }}
                    ></div>
                    {/* Border Ring */}
                    <div 
                        className={`absolute rounded-full border-2 border-dashed opacity-60 ${getBorderColorForType(zone.type)}`}
                        style={{ width: `${visualSize}px`, height: `${visualSize}px` }}
                    ></div>
                    
                    {/* Center Icon Pin */}
                    <div className={`relative z-10 w-10 h-10 rounded-full shadow-lg border-2 border-white flex items-center justify-center text-white bg-gradient-to-br ${getGradientForType(zone.type)} transition-transform group-hover:scale-110`}>
                        {getIconForType(zone.type, 18)}
                    </div>

                    {/* Zone Name Label */}
                    <div className="mt-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded-md shadow-sm border border-white/50">
                        <span className="text-[10px] font-bold text-slate-700 whitespace-nowrap">{zone.name}</span>
                    </div>
                </div>
            );
        })}

        {/* Location Selection Visualization (Create Step 2 Only) */}
        {isLocationStep && (
           <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
               {/* Fixed Center Pin */}
               <div className="relative -mt-10 flex flex-col items-center">
                  <div className="w-12 h-12 bg-blue-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20">
                     <MapPin size={24} className="text-white fill-white" />
                  </div>
                  <div className="w-1 h-8 bg-blue-600 rounded-full -mt-2 z-10"></div>
                  <div className="w-4 h-1.5 bg-black/20 rounded-[100%] blur-[2px] mt-1"></div>
                  
                  {/* Radius Preview Ring */}
                  <div 
                     className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-blue-500 bg-blue-500/10 animate-pulse"
                     style={{ 
                       width: `${(tempZone.radius || 200)}px`, 
                       height: `${(tempZone.radius || 200)}px`,
                       transition: 'all 0.3s ease' 
                     }}
                  ></div>
               </div>
           </div>
        )}
    </div>
  );

  // VIEW 1: Main List
  if (mode === 'LIST') {
    return (
      <div className="h-full flex flex-col relative bg-slate-50 font-sans">
        {renderMapBackground()}
        
        {/* Header - Android Style (Refined) */}
        <div className="absolute top-0 left-0 right-0 p-4 pt-6 z-20 flex justify-between items-center">
           <div className="flex items-center gap-3">
               <button 
                 onClick={onBack} 
                 className="w-11 h-11 flex items-center justify-center text-slate-800 bg-white rounded-full shadow-sm active:scale-95 transition-transform"
               >
                 <ArrowLeft size={22} strokeWidth={2.5}/>
               </button>
               <div className="bg-[#FFF1E5] px-5 py-2.5 rounded-full shadow-sm">
                 <h1 className="text-[15px] font-extrabold text-[#1E293B]">Geo Fence</h1>
               </div>
           </div>
           
           <div className="flex items-center gap-2">
               <button 
                 onClick={() => setMode('TUTORIAL')}
                 className="w-11 h-11 flex items-center justify-center text-slate-700 bg-white rounded-[16px] shadow-sm active:scale-95 transition-transform"
               >
                 <HelpCircle size={22} strokeWidth={2.5}/>
               </button>
               <button 
                 onClick={() => setMode('NOTIFICATIONS')}
                 className="w-11 h-11 flex items-center justify-center text-slate-700 bg-white rounded-[16px] shadow-sm active:scale-95 transition-transform relative"
               >
                 <Bell size={22} strokeWidth={2.5}/>
                 {/* Red dot badge for new notifications */}
                 {hasUnread && <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
               </button>
           </div>
        </div>

        {/* Content Sheet */}
        <div 
            className={`mt-auto relative z-10 w-full flex flex-col pb-0 rounded-t-[32px] rounded-b-none overflow-hidden ${isDragging ? '' : 'transition-all duration-300 ease-in-out'}`}
            style={{ height: `${sheetHeight}%` }}
        >
            <div className="absolute inset-0 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-0 rounded-t-[32px] rounded-b-none"></div>
            
           {/* Drag Handle Area */}
           <div 
             className="w-full pt-4 pb-4 cursor-grab active:cursor-grabbing touch-none flex justify-center items-center shrink-0 relative z-20 bg-white rounded-t-[32px]"
             onPointerDown={handlePointerDown}
             onPointerMove={handlePointerMove}
             onPointerUp={handlePointerUp}
             onPointerCancel={handlePointerUp}
           >
             <div className="w-10 h-1.5 bg-slate-200 rounded-full pointer-events-none"></div>
           </div>

           {zones.length === 0 ? (
             <div className="flex-1 flex flex-col items-center justify-center px-8 text-center pb-8 pt-2 overflow-y-auto animate-in fade-in slide-in-from-bottom-4 bg-white relative z-10 no-scrollbar">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-4 relative shrink-0">
                    <div className="absolute inset-0 border-4 border-dashed border-blue-200 rounded-full animate-[spin_10s_linear_infinite]"></div>
                    <MapPin size={36} className="text-blue-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1.5">No Safe Zones Yet</h3>
                <p className="text-slate-500 text-[13px] mb-5 leading-snug">
                  Create a safe zone to get notified when your friends enter or leave specific areas.
                </p>
                <button 
                  onClick={handleStartCreate}
                  className="w-full bg-gradient-to-r from-[#B042F5] to-[#E94B8A] text-white font-bold h-[52px] rounded-[77px] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 shadow-sm shrink-0"
                >
                  <Plus size={20} strokeWidth={3} />
                  Create New Zone
                </button>
             </div>
           ) : (
             <div className="flex-1 px-5 overflow-y-auto no-scrollbar relative flex flex-col pb-[100px] scroll-smooth z-10">
                <div className="flex items-center justify-between mb-4 mt-2">
                   <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">
                     {zones.filter(z => z.members.length > 0).length} ACTIVE ZONES
                   </p>
                   <button
                     type="button"
                     onClick={handleStartCreate}
                     aria-label="Add new zone"
                     title="Add new zone"
                     className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600 shadow-sm active:scale-95 transition-transform"
                   >
                     <Plus size={20} strokeWidth={2.5} />
                   </button>
                </div>
                
                <div className="space-y-4 flex-1">
                  {zones.map(zone => {
                    const isEmpty = zone.members.length === 0;
                    return (
                      <div key={zone.id} className="relative flex flex-col overflow-visible rounded-[18px] border border-slate-200 bg-white p-3 shadow-[0_2px_10px_rgb(15,23,42,0.04)] transition-all hover:shadow-[0_6px_18px_rgb(15,23,42,0.08)]">
                        
                        <div className="flex flex-col gap-3">
                           {/* Top Row: Icon + Header Info */}
                           <div className="flex items-start gap-3">
                               {/* Icon */}
                               <div className={`w-[42px] h-[42px] shrink-0 rounded-full flex items-center justify-center shadow-sm transition-colors ${
                                   isEmpty 
                                    ? 'bg-[#F1F5F9] text-[#94A3B8]' 
                                    : `text-white bg-gradient-to-br ${getGradientForType(zone.type)}`
                               }`}>
                                  {getIconForType(zone.type, 20)}
                               </div>
                               
                               {/* Info */}
                               <div className="flex-1 min-w-0 flex flex-col">
                                  <div className="flex justify-between items-start">
                                     <div className="flex-1 min-w-0 pr-2">
                                        <h3 className="font-extrabold text-slate-900 text-[16px] leading-tight mb-1 truncate">{zone.name}</h3>
                                        <p className="text-[12px] font-semibold text-slate-500 truncate">{zone.address}</p>
                                     </div>
                                     <div className="flex items-center gap-1 shrink-0">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); handleAddMembersToZone(zone); }}
                                            className="p-1.5 text-slate-500 transition-colors hover:text-blue-600"
                                            title="Manage members"
                                        >
                                            <Users size={17} strokeWidth={2.2} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setOpenZoneMenuId(openZoneMenuId === zone.id ? null : zone.id); }}
                                            className={`rounded-lg p-1.5 transition-colors ${openZoneMenuId === zone.id ? 'bg-slate-100 text-slate-700' : 'text-slate-400 hover:text-slate-700'}`}
                                            title="More zone actions"
                                        >
                                            <MoreHorizontal size={17} strokeWidth={2.5} />
                                        </button>
                                     </div>
                                  </div>
                               </div>
                           </div>

                           {openZoneMenuId === zone.id && (
                             <div className="absolute right-4 top-14 z-20 flex min-w-[112px] flex-col overflow-hidden rounded-xl border border-slate-100 bg-white p-1 shadow-xl">
                               <button
                                 type="button"
                                 onClick={(event) => { event.stopPropagation(); setOpenZoneMenuId(null); handleEditZone(zone); }}
                                 className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-slate-600 hover:bg-slate-50"
                               >
                                 <Edit2 size={14} /> Edit
                               </button>
                               <button
                                 type="button"
                                 onClick={(event) => { event.stopPropagation(); setOpenZoneMenuId(null); requestDelete(zone.id); }}
                                 className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50"
                               >
                                 <Trash2 size={14} /> Delete
                               </button>
                               <button
                                 type="button"
                                 onClick={(event) => { event.stopPropagation(); setOpenZoneMenuId(null); toggleMuteZone(zone.id); }}
                                 className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-slate-600 hover:bg-slate-50"
                               >
                                 {zone.isMuted ? <Bell size={14} /> : <BellOff size={14} />}
                                 {zone.isMuted ? 'Enable alerts' : 'Mute alerts'}
                               </button>
                             </div>
                           )}
                              
                           {/* Members Row */}
                           <div className="mt-1">
                                {isEmpty ? (
                                  <div className="flex items-center justify-between bg-[#FFF6EE] rounded-[12px] px-3 py-2 border border-[#FFE4CC]">
                                      <div className="flex items-center gap-2 text-[#F97316]">
                                          <AlertCircle size={14} strokeWidth={2.5} />
                                          <span className="text-[11px] font-extrabold leading-tight">No members assigned</span>
                                      </div>
                                      <button 
                                          onClick={() => handleAddMembersToZone(zone)}
                                          className="text-[11px] bg-white text-[#F97316] px-3 py-1 rounded-lg font-extrabold shadow-sm active:scale-95 transition-transform"
                                      >
                                        Add
                                      </button>
                                  </div>
                                ) : (
                                  <div className="flex items-center justify-between">
                                     <div className="flex -space-x-2">
                                        {zone.members.map(mid => {
                                          const friend = FRIENDS.find(f => f.id === mid);
                                          return (
                                            <div key={mid} className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-bold shadow-sm ${friend?.color || 'bg-slate-400'}`}>
                                              {friend?.avatar}
                                            </div>
                                          );
                                        })}
                                     </div>
                                     <div className="flex items-center gap-1.5">
                                        {zone.alerts.includes('enter') && <div className="flex h-7 items-center gap-1 rounded-full bg-emerald-50 px-2 text-[10px] font-extrabold text-emerald-600"><LogIn size={13} strokeWidth={2.5}/> In</div>}
                                        {zone.alerts.includes('leave') && <div className="flex h-7 items-center gap-1 rounded-full bg-rose-50 px-2 text-[10px] font-extrabold text-rose-500"><LogOut size={13} strokeWidth={2.5}/> Out</div>}
                                     </div>
                                  </div>
                                )}
                           </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
             </div>
           )}

        </div>

        {/* Delete Confirmation Dialog */}
        {deleteConfirmId && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-6 animate-in fade-in">
                <div className="bg-white w-full max-w-sm rounded-[32px] p-6 shadow-2xl scale-100 animate-in zoom-in-95">
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                        <Trash2 size={32} />
                    </div>
                    <h3 className="text-xl font-extrabold text-center text-slate-800 mb-2">Delete Zone?</h3>
                    <p className="text-center text-slate-500 mb-8 text-sm leading-relaxed">
                        Are you sure you want to delete this zone? This action cannot be undone.
                    </p>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="flex-1 h-[50px] bg-slate-100 hover:bg-slate-200 rounded-[77px] font-bold text-slate-600 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={confirmDelete}
                            className="flex-1 h-[50px] bg-red-500 hover:bg-red-600 rounded-[77px] font-bold text-white transition-colors"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        )}
      </div>
    );
  }

  // VIEW 2: Create Wizard (Now Full Screen)
  return (
      <div className="h-full flex flex-col relative bg-slate-50 font-sans">
        {mode === 'SEARCH_LOCATION' ? (
          <LocationSearchView 
            onBack={() => setMode('CREATE_1')}
            onSelectLocation={(address) => {
              setTempZone({ ...tempZone, address });
              setMode('CREATE_1');
            }}
            initialQuery={tempZone.address}
          />
        ) : mode === 'NOTIFICATIONS' ? (
          <div className="flex-1 flex flex-col bg-slate-50 animate-in slide-in-from-right-4 duration-300">
             {/* Header */}
             <div className="pt-6 pb-4 px-4 bg-white border-b border-slate-100 shadow-sm sticky top-0 z-20 flex items-center justify-between">
                {isSelectMode ? (
                  <div className="flex items-center gap-3 w-full justify-between">
                     <div className="flex items-center gap-3">
                        <button 
                          onClick={() => {
                              setIsSelectMode(false);
                              setSelectedNotifications([]);
                          }}
                          className="w-10 h-10 flex items-center justify-center text-slate-800 rounded-full hover:bg-slate-100 active:scale-95 transition-all -ml-2"
                        >
                          <X size={24} strokeWidth={2.5} />
                        </button>
                        <h1 className="text-xl font-extrabold text-slate-900">{selectedNotifications.length} selected</h1>
                     </div>
                     <div className="flex items-center gap-2">
                        <button 
                          onClick={toggleSelectAll}
                          className="text-[14px] font-bold text-blue-600 px-2 py-1.5 active:scale-95 transition-transform"
                        >
                          {selectedNotifications.length === notifications.length ? 'Deselect All' : 'Select All'}
                        </button>
                        <button 
                          onClick={() => setShowDeleteConfirm(true)}
                          disabled={selectedNotifications.length === 0}
                          className="w-9 h-9 flex items-center justify-center text-red-500 hover:text-red-600 hover:bg-red-50 rounded-full active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Trash2 size={20} strokeWidth={2} />
                        </button>
                     </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setMode('LIST')}
                        className="w-10 h-10 flex items-center justify-center text-slate-800 rounded-full hover:bg-slate-100 active:scale-95 transition-all -ml-2"
                      >
                        <ArrowLeft size={24} strokeWidth={2.5} />
                      </button>
                      <h1 className="text-xl font-extrabold text-slate-900">Notifications</h1>
                    </div>
                    <div className="flex items-center gap-1">
                      {hasUnread && !notificationsCleared && (
                        <button 
                          onClick={() => {
                            setHasUnread(false);
                            setNotifications(notifications.map(n => ({...n, isUnread: false})));
                          }} 
                          className="w-9 h-9 flex items-center justify-center text-blue-600 hover:text-blue-700 bg-blue-50 rounded-full hover:bg-blue-100 active:scale-95 transition-all mr-1"
                          title="Mark all as read"
                        >
                            <CheckCheck size={20} strokeWidth={2.5} />
                        </button>
                      )}
                      <button 
                        onClick={() => setMode('NOTIFICATION_SETTINGS')} 
                        className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-full hover:bg-slate-50 active:scale-95 transition-all"
                        title="Notification Settings"
                      >
                          <Settings size={20} />
                      </button>
                    </div>
                  </>
                )}
             </div>

             {/* List */}
             <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {notifications.length === 0 ? (
                   <div className="flex flex-col items-center justify-center h-full text-center mt-20">
                      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-4">
                         <BellOff size={32} />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-2">No notifications yet</h3>
                      <p className="text-sm text-slate-500 leading-relaxed max-w-[200px]">
                         When your friends enter or leave zones, you'll see alerts here.
                      </p>
                   </div>
                ) : (
                   <>
                      {['Today', 'Yesterday'].map(dateGroup => {
                          const groupNotifications = notifications.filter(n => n.date === dateGroup);
                          if (groupNotifications.length === 0) return null;
                          
                          return (
                              <div key={dateGroup} className={dateGroup === 'Yesterday' ? 'pt-2' : ''}>
                                 <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-1">{dateGroup}</h3>
                                 <div className="space-y-3">
                                    {groupNotifications.map(notification => {
                                        const isSelected = selectedNotifications.includes(notification.id);
                                        return (
                                            <div 
                                                key={notification.id}
                                                onClick={() => {
                                                    if (isSelectMode) toggleSelectNotification(notification.id);
                                                }}
                                                onContextMenu={(e) => {
                                                    e.preventDefault();
                                                    handleLongPress(notification.id);
                                                }}
                                                // Support long press for touch devices
                                                onTouchStart={() => {
                                                    window.longPressTimer = setTimeout(() => {
                                                        handleLongPress(notification.id);
                                                    }, 500);
                                                }}
                                                onTouchEnd={() => clearTimeout(window.longPressTimer)}
                                                onTouchMove={() => clearTimeout(window.longPressTimer)}
                                                className={`bg-white rounded-[20px] p-4 shadow-sm border relative overflow-hidden transition-all select-none ${
                                                    isSelectMode ? 'cursor-pointer' : ''
                                                } ${
                                                    isSelected ? 'border-blue-500 bg-blue-50/30' : 'border-slate-100'
                                                }`}
                                            >
                                                <div className="flex gap-4 items-start">
                                                    {isSelectMode && (
                                                        <div className="flex items-center justify-center h-10 shrink-0">
                                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                                                                isSelected ? 'bg-blue-500 border-blue-500' : 'border-slate-300'
                                                            }`}>
                                                                {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                                                            </div>
                                                        </div>
                                                    )}
                                                    
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                                                        notification.type === 'enter' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                                                    }`}>
                                                       {notification.type === 'enter' ? <LogIn size={20} strokeWidth={2.5}/> : <LogOut size={20} strokeWidth={2.5}/>}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                       <div className="flex justify-between items-start mb-1">
                                                          <span className="font-bold text-slate-900 truncate">{notification.user}</span>
                                                          <div className="flex items-center gap-1.5 mt-0.5 shrink-0 pl-2">
                                                              <span className="text-xs text-slate-400 font-medium leading-none">{notification.time}</span>
                                                              {notification.isUnread && <div className="w-2 h-2 bg-red-500 rounded-full shrink-0 shadow-sm border border-white"></div>}
                                                          </div>
                                                       </div>
                                                       <p className="text-sm text-slate-600 leading-snug truncate">
                                                          {notification.type === 'enter' ? 'Arrived at ' : 'Left '}<span className="font-bold text-slate-800">{notification.zone}</span>.
                                                       </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                 </div>
                              </div>
                          );
                      })}
                   </>
                )}
             </div>
             
             {/* Delete Confirmation Dialog */}
             {showDeleteConfirm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
                  <div className="bg-white rounded-[24px] w-full max-w-[320px] p-6 shadow-2xl animate-in zoom-in-95 duration-200">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-red-500 mb-4 mx-auto">
                      <Trash2 size={24} strokeWidth={2.5} />
                    </div>
                    <h3 className="text-xl font-bold text-center text-slate-900 mb-2">Delete Notifications?</h3>
                    <p className="text-slate-500 text-center text-[15px] mb-6 leading-relaxed">
                      Are you sure you want to delete {selectedNotifications.length} selected notification{selectedNotifications.length > 1 ? 's' : ''}? This action cannot be undone.
                    </p>
                    <div className="flex gap-3">
                      <button 
                        onClick={() => setShowDeleteConfirm(false)}
                        className="flex-1 bg-slate-100 text-slate-700 font-bold h-[48px] rounded-xl active:bg-slate-200 transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={confirmDeleteSelected}
                        className="flex-1 bg-red-500 text-white font-bold h-[48px] rounded-xl active:bg-red-600 transition-colors shadow-sm shadow-red-500/20"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
             )}
          </div>
        ) : mode === 'NOTIFICATION_SETTINGS' ? (
          <NotificationSettingsView onBack={() => setMode('NOTIFICATIONS')} />
        ) : mode === 'TUTORIAL' ? (
          <div className="flex-1 flex flex-col bg-white animate-in slide-in-from-bottom-8 duration-500">
             {/* Header */}
             <div className="pt-6 pb-4 px-4 bg-white flex items-center justify-between sticky top-0 z-20 shadow-sm border-b border-slate-100">
                <button 
                  onClick={() => setMode('LIST')}
                  className="w-10 h-10 flex items-center justify-center text-slate-800 rounded-full hover:bg-slate-50 active:scale-95 transition-all -ml-2"
                >
                  <ArrowLeft size={24} strokeWidth={2.5} />
                </button>
                <h1 className="text-xl font-extrabold text-slate-900 absolute left-1/2 -translate-x-1/2">Tutorial</h1>
                <div className="w-10"></div> {/* Spacer for centering */}
             </div>

             <div className="flex-1 overflow-y-auto px-6 pb-6 flex flex-col">
                <div className="mb-6 text-center mt-2">
                   <div className="w-[72px] h-[72px] bg-gradient-to-br from-blue-100 to-cyan-50 rounded-[24px] flex items-center justify-center mx-auto mb-4 text-blue-600 shadow-[0_8px_30px_rgba(168,85,247,0.15)] border-[4px] border-white">
                      <HelpCircle size={36} strokeWidth={2.5} />
                   </div>
                   <h1 className="text-2xl font-extrabold text-slate-900 mb-2 tracking-tight">How it works</h1>
                   <p className="text-slate-500 text-[14px] leading-snug px-4 font-medium">
                      Geo Fence helps keep your loved ones safe by notifying you when they arrive or leave specific areas.
                   </p>
                </div>

                <div className="space-y-0 relative flex-1">
                    {/* Vertical connecting line */}
                    <div className="absolute left-[20px] top-4 bottom-10 w-[2px] bg-slate-100"></div>
                    
                    {/* Step 1 */}
                    <div className="relative flex items-start gap-4 pb-6">
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white shrink-0 relative z-10 shadow-md border-[3px] border-white">
                          <MapPin size={18} strokeWidth={2.5} />
                       </div>
                       <div className="pt-1.5">
                          <h3 className="font-extrabold text-slate-900 text-[15px] mb-1">1. Create a Zone</h3>
                          <p className="text-slate-500 text-[13px] leading-snug font-medium">
                             Set up locations like Home, School, or Work by dragging the map and adjusting the radius.
                          </p>
                       </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex items-start gap-4 pb-6">
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-600 flex items-center justify-center text-white shrink-0 relative z-10 shadow-md border-[3px] border-white">
                          <UserPlus size={18} strokeWidth={2.5} />
                       </div>
                       <div className="pt-1.5">
                          <h3 className="font-extrabold text-slate-900 text-[15px] mb-1">2. Assign Members</h3>
                          <p className="text-slate-500 text-[13px] leading-snug font-medium">
                             Select the friends or family members you want to track for this specific zone.
                          </p>
                       </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex items-start gap-4">
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center text-white shrink-0 relative z-10 shadow-md border-[3px] border-white">
                          <Bell size={18} strokeWidth={2.5} />
                       </div>
                       <div className="pt-1.5">
                          <h3 className="font-extrabold text-slate-900 text-[15px] mb-1">3. Get Notified</h3>
                          <p className="text-slate-500 text-[13px] leading-snug font-medium">
                             Receive instant alerts on your phone whenever assigned members enter or leave the zone.
                          </p>
                       </div>
                    </div>
                </div>
                
                <div className="mt-4 pt-4">
                   <button 
                     onClick={() => setMode('LIST')}
                     className="w-full bg-[#1E293B] text-white font-bold h-[56px] rounded-[20px] text-[16px] active:scale-[0.98] transition-transform flex items-center justify-center shadow-xl shadow-slate-900/20"
                   >
                     Got it, thanks!
                   </button>
                </div>
             </div>
          </div>
        ) : (
          <>
            {/* Wizard Header */}
            <div className="absolute top-0 left-0 right-0 p-4 pt-6 z-20 flex justify-between items-center pointer-events-none">
               <button 
                 onClick={() => mode === 'CREATE_1' ? setMode('LIST') : setMode('CREATE_1')}
                 className="w-11 h-11 flex items-center justify-center text-slate-800 bg-white rounded-full shadow-sm active:scale-95 transition-transform pointer-events-auto"
               >
                 <ArrowLeft size={22} strokeWidth={2.5}/>
               </button>
               
               <div className="w-11"></div> {/* Spacer to balance layout */}
            </div>

      {/* Wizard Content Card */}
      {/* STEP 1: Name, Type, Location, Radius (Combined) */}
      {mode === 'CREATE_1' && (
           <div className="flex-1 min-h-0 flex flex-col bg-white">
              {/* Map Preview Area - Full width with real map background */}
              <div className="relative w-full h-[220px] pointer-events-auto">
                  <div 
                    className="w-full h-full relative"
                    style={{
                      backgroundImage: 'url(/asset/地图1%201.png)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                      {/* Center Pin & Radius */}
                      <div className="absolute inset-0 flex items-center justify-center">
                          {/* Radius Circle */}
                          <div 
                             className="rounded-full border-2 border-blue-500 bg-blue-500/10"
                             style={{ 
                               width: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`, 
                               height: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`,
                               transition: 'all 0.3s ease' 
                             }}
                          ></div>
                          
                          {/* Pin */}
                          <div className="absolute w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20">
                             <MapPin size={24} className="text-white fill-white" />
                          </div>
                      </div>
                  </div>
              </div>

              {/* Form Content */}
              <div className="h-[50vh] min-h-0 flex-none px-6 pt-6 pb-8 overflow-y-auto bg-white relative z-10 rounded-t-[24px] -mt-4">
                  
                  {/* Preset and radius controls */}
                  <div className="mb-6 space-y-5">
                    <div>
                      <label className="mb-2 block text-[10px] font-extrabold tracking-wider text-slate-400">PRESET</label>
                      {renderWheelPicker(
                        [
                          { value: 'home' as ZoneType, label: 'Home' },
                          { value: 'work' as ZoneType, label: 'Work' },
                          { value: 'school' as ZoneType, label: 'School' },
                          { value: 'coffee' as ZoneType, label: 'Coffee' }
                        ],
                        tempZone.type,
                        (value) => setTempZone({ ...tempZone, type: value }),
                        (item, active) => (
                          <span className="flex items-center gap-2 uppercase tracking-wider">
                            <span className={active ? 'text-blue-600' : 'text-slate-400'}>{getIconForType(item.value, 17)}</span>
                            <span>{item.label}</span>
                          </span>
                        )
                      )}
                    </div>
                    <div>
                      <label className="mb-2 block text-[10px] font-extrabold tracking-wider text-slate-400">RADIUS</label>
                      <div className="rounded-[12px] border border-slate-100 bg-[#FAFAFA] px-4 py-3">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500">Zone radius</span>
                          <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-extrabold text-blue-600">{tempZone.radius}m</span>
                        </div>
                        <div className="relative h-2 rounded-full bg-slate-200">
                          <div
                            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
                            style={{ width: `${((tempZone.radius - 50) / 950) * 100}%` }}
                          />
                          <input
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={tempZone.radius}
                            onChange={(event) => setTempZone({ ...tempZone, radius: Number(event.target.value) })}
                            aria-label="Zone radius"
                            className="absolute inset-0 z-10 h-2 w-full cursor-pointer appearance-none rounded-full bg-transparent [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-blue-600 [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-blue-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Zone name */}
                  <div className="mb-5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block tracking-wider">ZONE NAME</label>
                     <input 
                        type="text" 
                        placeholder="e.g. My Sweet Home"
                        value={tempZone.name}
                        onChange={(e) => setTempZone({...tempZone, name: e.target.value})}
                        className="w-full h-[46px] px-4 rounded-[12px] border border-slate-100 bg-[#FAFAFA] focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none text-base text-slate-800 font-bold placeholder:text-slate-400 transition-all"
                     />
                  </div>

                  {/* Location Input (ReadOnly) */}
                  <div className="mb-8">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block tracking-wider">LOCATION</label>
                    <div 
                        className="flex items-center w-full h-[46px] border border-slate-100 bg-[#FAFAFA] rounded-[12px] overflow-hidden transition-all hover:border-slate-200 cursor-pointer active:scale-[0.99]"
                        onClick={() => setMode('SEARCH_LOCATION')}
                    >
                        <input 
                            type="text" 
                            value={tempZone.address || ''}
                            readOnly
                            placeholder="Select a location"
                            className="flex-1 h-full px-4 bg-transparent text-base text-slate-800 font-bold truncate focus:outline-none cursor-pointer placeholder:text-slate-400 placeholder:font-normal"
                        />
                        <div className="w-[46px] h-full flex items-center justify-center border-l border-slate-100 shrink-0 text-blue-500 bg-white">
                            <MapPin size={20} strokeWidth={2.5} />
                        </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setMode('CREATE_2')}
                    disabled={!tempZone.name?.trim() || !tempZone.address?.trim()}
                    className={`w-full h-[52px] rounded-[77px] font-bold text-[15px] transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-1.5 ${
                        (tempZone.name?.trim() && tempZone.address?.trim())
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white' 
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Next Step <ChevronRight size={16} strokeWidth={3} />
                  </button>
              </div>
           </div>
      )}

      {/* STEP 2: Members & Alerts */}
      {mode === 'CREATE_2' && (
           <div className="flex-1 flex flex-col bg-white">
              {/* Top empty space to reveal map (consistent with step 1) */}
              <div className="relative w-full h-[220px] pointer-events-auto">
                  <div 
                    className="w-full h-full relative"
                    style={{
                      backgroundImage: 'url(/asset/地图1%201.png)',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                      {/* Radius Preview Ring & Pin (Same as Step 1 but static/faded) */}
                      <div className="absolute inset-0 flex items-center justify-center">
                          <div 
                             className="rounded-full border-2 border-blue-500 bg-blue-500/10"
                             style={{ 
                               width: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`, 
                               height: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`,
                             }}
                          ></div>
                          <div className="absolute w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20">
                             <MapPin size={24} className="text-white fill-white" />
                          </div>
                      </div>
                      {/* Optional Overlay to differentiate steps slightly, removed for exact match */}
                  </div>
              </div>

              <div className="flex-1 relative z-10 w-full bg-white rounded-t-[24px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] flex flex-col pt-6 pb-8 -mt-4">
                  <div className="px-6 flex flex-col h-full animate-in fade-in duration-300">
                      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Who to Track?</h2>
                  <p className="text-sm text-slate-400 mb-6">Select friends and notification triggers.</p>

                  {/* Friend Selection */}
                  <div className="mb-6">
                     <label className="text-[10px] font-bold text-slate-400 uppercase mb-3 block tracking-wider">SELECT MEMBERS</label>
                     <div className="space-y-3 max-h-[220px] overflow-y-auto">
                        {FRIENDS.map(friend => {
                           const isSelected = tempZone.members?.includes(friend.id);
                           return (
                              <div 
                                key={friend.id}
                                onClick={() => {
                                   const current = tempZone.members || [];
                                   const newMembers = isSelected ? current.filter(id => id !== friend.id) : [...current, friend.id];
                                   setTempZone({...tempZone, members: newMembers});
                                }}
                                className={`flex items-center p-3 rounded-[16px] border cursor-pointer transition-all ${isSelected ? 'border-blue-500 bg-blue-50/50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                              >
                                 <div className={`w-[38px] h-[38px] rounded-full ${friend.color} flex items-center justify-center text-white text-sm font-bold mr-4`}>
                                    {friend.avatar}
                                 </div>
                                 <span className="font-bold text-[15px] text-slate-800 flex-1">{friend.name}</span>
                                 <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-blue-500 border-blue-500' : 'border-slate-200 bg-transparent'}`}>
                                    {isSelected && <Check size={14} className="text-white stroke-[3]" />}
                                 </div>
                              </div>
                           );
                        })}
                     </div>
                  </div>

                  {/* Notification Triggers */}
                  <div className="mb-8">
                     <label className="text-[10px] font-bold text-slate-400 uppercase mb-3 block tracking-wider">NOTIFY ME WHEN</label>
                     <div className="flex gap-3">
                        {[
                          { id: 'enter', label: 'Arrives', icon: <LogIn size={18}/> },
                          { id: 'leave', label: 'Leaves', icon: <LogOut size={18}/> }
                        ].map(opt => {
                           const isSelected = tempZone.alerts?.includes(opt.id as AlertType);
                           return (
                              <button
                                 key={opt.id}
                                 onClick={() => {
                                    const current = tempZone.alerts || [];
                                    const newAlerts = isSelected ? current.filter(a => a !== opt.id) : [...current, opt.id as AlertType];
                                    setTempZone({...tempZone, alerts: newAlerts});
                                 }}
                                 className={`flex-1 py-4 rounded-[14px] border flex flex-col items-center justify-center gap-1.5 transition-all ${isSelected ? 'bg-[#222A3F] text-white border-[#222A3F]' : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'}`}
                              >
                                 {opt.icon}
                                 <span className="text-[11px] font-extrabold uppercase tracking-wider">{opt.label}</span>
                              </button>
                           );
                        })}
                     </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-auto pt-4">
                     <button 
                        onClick={handleSaveZone}
                        className="w-full bg-gradient-to-r from-[#B042F5] to-[#E94B8A] text-white font-bold text-[16px] h-[56px] rounded-[77px] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 shadow-sm"
                     >
                        <Check size={20} strokeWidth={3} />
                        {editingId ? 'Update Zone' : 'Create Zone'}
                     </button>
                  </div>
              </div>
           </div>
           </div>
      )}
      </>
     )}
      </div>
    );
};

export default GeoFenceView;

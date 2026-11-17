
import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, Plus, MapPin, Home, Briefcase, Coffee, 
  GraduationCap, Trash2, Bell, BellOff, Battery, LogIn, LogOut, 
  Check, ChevronRight, UserPlus, Users, AlertCircle, X, Settings, Edit2, Search, ChevronDown, HelpCircle, MoreHorizontal,
  CheckCheck
} from 'lucide-react';
import type { TrackerData } from './MapView';
import { inferPlacePreset, type PlacePresetId } from './placePresets';

interface GeoFenceViewProps {
  onBack: () => void;
  friends?: TrackerData[];
  initialFriendId?: string;
}

// Types for our data model
type ZoneType = PlacePresetId;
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
  typeExplicit?: boolean;
  radius: number; // meters
  address: string;
  members: string[]; // IDs of friends
  alerts: AlertType[];
  isMuted?: boolean; // Local mute for this specific zone
  // Visual coordinates for the mock map (0-100%)
  visualPosition: { top: number; left: number };
}

const ZONE_STORAGE_KEY = 'cyanlocate_care_places_demo_v2';
const canUsePlaceAlerts = (friend: TrackerData) => !friend.isDemo || friend.isActivated;

const loadZones = (friends: TrackerData[]): Zone[] => {
  const eligibleIds = new Set(friends.filter(canUsePlaceAlerts).map(friend => friend.id));
  try {
    const raw = window.localStorage.getItem(ZONE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter(zone => zone && typeof zone.id === 'string' && Array.isArray(zone.members)).map(zone => ({ ...zone, members: zone.members.filter((id: string) => eligibleIds.has(id)) }));
    }
  } catch {}
  return [
    { id: 'z1', name: 'Home', type: 'home', radius: 150, address: 'Central Park, NY', members: [], alerts: ['enter'], visualPosition: { top: 25, left: 30 } },
    { id: 'z2', name: 'Office', type: 'work', radius: 200, address: 'Downtown, NY', members: friends.filter(canUsePlaceAlerts).slice(0, 2).map(friend => friend.id), alerts: ['enter', 'leave'], visualPosition: { top: 55, left: 70 } }
  ];
};

export const getFriendPlaceAlerts = (friendId: string, friends: TrackerData[]) =>
  loadZones(friends)
    .filter(zone => zone.members.includes(friendId))
    .map(zone => ({
      id: zone.id,
      name: zone.name,
      type: zone.typeExplicit || zone.type !== 'custom' ? zone.type : inferPlacePreset(zone.name),
      address: zone.address,
      radius: zone.radius,
      arrivals: zone.alerts.includes('enter'),
      departures: zone.alerts.includes('leave'),
      isMuted: Boolean(zone.isMuted),
      visualPosition: zone.visualPosition,
    }));

export interface FriendPlaceAlertInput {
  name: string;
  type?: ZoneType;
  address: string;
  radius: number;
  arrivals: boolean;
  departures: boolean;
  visualPosition?: { top: number; left: number };
}

const alertsFromInput = (input: FriendPlaceAlertInput): AlertType[] =>
  [input.arrivals && 'enter', input.departures && 'leave'].filter(Boolean) as AlertType[];

export const createFriendPlaceAlert = (
  friendId: string,
  friends: TrackerData[],
  input: FriendPlaceAlertInput,
) => {
  const zone: Zone = {
    id: `friend-${Date.now()}`,
    name: input.name.trim(),
    type: input.type || 'custom',
    typeExplicit: true,
    radius: input.radius,
    address: input.address.trim(),
    members: [friendId],
    alerts: alertsFromInput(input),
    isMuted: false,
    visualPosition: input.visualPosition || { top: 50, left: 50 },
  };
  try {
    window.localStorage.setItem(ZONE_STORAGE_KEY, JSON.stringify([...loadZones(friends), zone]));
  } catch {}
};

export const updateFriendPlaceAlert = (friendId: string, friends: TrackerData[], alertId: string, input: FriendPlaceAlertInput) => {
  const zones = loadZones(friends);
  const zone = zones.find(item => item.id === alertId && item.members.includes(friendId));
  if (!zone) return false;
  const updated: Zone = {
    ...zone,
    name: input.name.trim(),
    type: input.type || zone.type,
    typeExplicit: true,
    address: input.address.trim(),
    radius: input.radius,
    alerts: [...alertsFromInput(input), ...zone.alerts.filter(alert => alert === 'battery')],
    visualPosition: input.visualPosition || zone.visualPosition,
  };
  const nextZones = zone.members.length > 1
    ? [...zones.map(item => item.id === alertId ? { ...item, members: item.members.filter(id => id !== friendId) } : item), { ...updated, id: `friend-${Date.now()}`, members: [friendId] }]
    : zones.map(item => item.id === alertId ? updated : item);
  try { window.localStorage.setItem(ZONE_STORAGE_KEY, JSON.stringify(nextZones)); return true; } catch { return false; }
};

export const deleteFriendPlaceAlert = (friendId: string, friends: TrackerData[], alertId: string) => {
  const zones = loadZones(friends);
  const zone = zones.find(item => item.id === alertId && item.members.includes(friendId));
  if (!zone) return false;
  const nextZones = zone.members.length > 1
    ? zones.map(item => item.id === alertId ? { ...item, members: item.members.filter(id => id !== friendId) } : item)
    : zones.filter(item => item.id !== alertId);
  try { window.localStorage.setItem(ZONE_STORAGE_KEY, JSON.stringify(nextZones)); return true; } catch { return false; }
};

const GeoFenceView: React.FC<GeoFenceViewProps> = ({ onBack, friends = [], initialFriendId }) => {
  const FRIENDS = friends.filter(canUsePlaceAlerts).map(friend => ({ id: friend.id, name: friend.name, avatar: friend.initial }));
  // State: View Mode (List vs Wizard Steps)
  const [mode, setMode] = useState<'LIST' | 'CREATE_1' | 'CREATE_2' | 'SEARCH_LOCATION' | 'NOTIFICATIONS' | 'NOTIFICATION_SETTINGS' | 'TUTORIAL'>(initialFriendId ? 'CREATE_1' : 'LIST');
  const [peopleStepBackMode, setPeopleStepBackMode] = useState<'LIST' | 'CREATE_1'>('CREATE_1');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [openZoneMenuId, setOpenZoneMenuId] = useState<string | null>(null);
  
  // State: Delete Confirmation
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  
  const [zones, setZones] = useState<Zone[]>(() => loadZones(friends));
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(() => zones[0]?.id || null);
  useEffect(() => {
    try { window.localStorage.setItem(ZONE_STORAGE_KEY, JSON.stringify(zones)); } catch {}
  }, [zones]);
  
  // State: Notifications
  const [hasUnread, setHasUnread] = useState(false);
  const [notificationsCleared, setNotificationsCleared] = useState(false);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [notifications, setNotifications] = useState<Array<{ id: string; type: string; user: string; time: string; zone: string; isUnread: boolean; date: string }>>([]);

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
    type: initialFriendId ? 'home' : 'custom',
    radius: 200,
    members: initialFriendId && FRIENDS.some(friend => friend.id === initialFriendId) ? [initialFriendId] : [],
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
        members: initialFriendId && FRIENDS.some(friend => friend.id === initialFriendId) ? [initialFriendId] : [],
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
    setPeopleStepBackMode('LIST');
    setMode('CREATE_2');
  };

  const handleSaveZone = () => {
    if (editingId) {
      // Update existing
      setZones(zones.map(z => z.id === editingId ? { ...tempZone, id: editingId, visualPosition: z.visualPosition, isMuted: z.isMuted } as Zone : z));
      setSelectedZoneId(editingId);
    } else {
      // Create new with RANDOM position for mock map
      const newZone: Zone = {
        id: Date.now().toString(),
        name: tempZone.name || 'Untitled Zone',
        type: tempZone.type || 'custom',
        radius: tempZone.radius || 200,
        address: tempZone.address || 'Unknown Location',
        members: initialFriendId ? [initialFriendId] : tempZone.members || [],
        alerts: tempZone.alerts || [],
        isMuted: false,
        visualPosition: {
            top: 20 + Math.random() * 50, // Random between 20% and 70%
            left: 20 + Math.random() * 60  // Random between 20% and 80%
        }
      };
      setZones([...zones, newZone]);
      setSelectedZoneId(newZone.id);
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
      if (selectedZoneId === deleteConfirmId) setSelectedZoneId(zones.find(z => z.id !== deleteConfirmId)?.id || null);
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
      case 'home': return 'from-blue-400 to-blue-600';
      case 'work': return 'from-orange-400 to-orange-600';
      case 'school': return 'from-blue-400 to-blue-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  const getColorForType = (type: ZoneType) => {
    switch(type) {
        case 'home': return 'bg-blue-500';
        case 'work': return 'bg-orange-500';
        case 'school': return 'bg-blue-500';
        default: return 'bg-blue-500';
    }
  };

  const getBorderColorForType = (type: ZoneType) => {
      switch(type) {
          case 'home': return 'border-blue-500';
          case 'work': return 'border-orange-500';
          case 'school': return 'border-blue-500';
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
        <div className="pointer-events-none absolute inset-x-2 top-[38px] h-8 rounded-xl border border-[var(--circle-accent)] bg-[var(--circle-sage)]" />
        <div className="relative z-10 flex h-[96px] flex-col items-center justify-center">
          {visibleItems.map((item, index) => {
            const active = index === 1;
            return (
              <button
                type="button"
                key={`${String(item.value)}-${index}`}
                onClick={() => onChange(item.value)}
                className={`flex h-8 w-full shrink-0 items-center justify-center rounded-xl text-sm transition-all ${active ? 'font-extrabold text-[var(--circle-accent)]' : 'font-medium text-slate-400'}`}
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

  const renderPlacesMap = () => (
    <section className="care-places-map" aria-label="Place alert map preview">
      <div className="care-places-map-canvas">
        {zones.map(zone => (
          <button
            key={zone.id}
            type="button"
            className={`care-places-map-marker ${zone.isMuted ? 'is-muted' : ''} ${selectedZoneId === zone.id ? 'is-selected' : ''}`}
            style={{ top: `${Math.max(25, Math.min(72, zone.visualPosition.top))}%`, left: `${Math.max(21, Math.min(79, zone.visualPosition.left))}%` }}
            onClick={() => {
              setSelectedZoneId(zone.id);
              document.getElementById(`care-place-${zone.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            aria-label={`Go to ${zone.name} alert rules`}
            aria-pressed={selectedZoneId === zone.id}
          >
            <span className="care-places-map-ring" style={{ width: Math.min(100, Math.max(58, zone.radius * 0.4)), height: Math.min(100, Math.max(58, zone.radius * 0.4)) }} />
            <span className="care-places-map-pin">{getIconForType(zone.type, 17)}</span>
            <span className="care-places-map-label">{zone.name}</span>
          </button>
        ))}
        {zones.length === 0 && <span className="care-places-map-empty">Your places will appear here.</span>}
      </div>
      <p>Place preview · Tap a marker to find its rules</p>
    </section>
  );

  // VIEW 1: Main List
  if (mode === 'LIST') {
    return (
      <div className="care-places circle-theme h-full flex flex-col relative">
        <div className="care-places-header flex justify-between items-center">
           <div className="flex items-center gap-3">
               <button 
                 onClick={onBack} 
                 aria-label="Back to home"
                 className="circle-icon-button"
               >
                 <ArrowLeft size={19} strokeWidth={2.3}/>
               </button>
               <h1>Place alerts</h1>
           </div>
           
           <div className="flex items-center gap-2">
               <button 
                 onClick={() => setMode('TUTORIAL')}
                 aria-label="How place alerts work"
                 className="circle-icon-button"
               >
                 <HelpCircle size={19} strokeWidth={2.3}/>
               </button>
               <button 
                 onClick={() => setMode('NOTIFICATIONS')}
                 aria-label="Place notifications"
                 className="circle-icon-button relative"
               >
                 <Bell size={19} strokeWidth={2.3}/>
                 {/* Red dot badge for new notifications */}
                 {hasUnread && <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
               </button>
           </div>
        </div>

        <div className="care-places-scroll">
          {renderPlacesMap()}
          <div className="care-places-sheet">
          <div className="care-places-section-head">
            <div>
              <span className="circle-kicker">YOUR PLACES</span>
              <h2>Your places</h2>
            </div>
            <button type="button" onClick={handleStartCreate} className="care-places-add-button"><Plus size={16} /> Add place</button>
          </div>

           {zones.length === 0 ? (
             <div className="care-places-empty">
                <MapPin size={26} />
                <h3>No places yet</h3>
                <p>Start with a place your family visits often, like home or school.</p>
             </div>
           ) : (
             <div className="care-places-list">
                  {zones.map(zone => {
                    const isEmpty = zone.members.length === 0;
                    return (
                      <div key={zone.id} id={`care-place-${zone.id}`} className={`care-place-card ${selectedZoneId === zone.id ? 'is-selected' : ''}`}>
                        
                        <div className="care-place-content">
                           <div className="care-place-top">
                             <div className="care-place-icon">{getIconForType(zone.type, 24)}</div>
                             <div className="care-place-heading">
                               <h3 className="care-place-name">{zone.name}</h3>
                               <p className="care-place-address">{zone.address}</p>
                               <span className="care-place-radius">{zone.radius} m radius</span>
                             </div>
                             <div className="care-place-top-actions">
                               <button type="button" onClick={(e) => { e.stopPropagation(); handleAddMembersToZone(zone); }} title="People and alerts" aria-label={`People and alerts for ${zone.name}`}>
                                 <Users size={18} />
                               </button>
                               <button type="button" onClick={(e) => { e.stopPropagation(); setOpenZoneMenuId(openZoneMenuId === zone.id ? null : zone.id); }} title="More place actions" aria-label={`More actions for ${zone.name}`} aria-expanded={openZoneMenuId === zone.id}>
                                 <MoreHorizontal size={20} />
                               </button>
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
                              
                           <div className="care-place-rule">
                                {isEmpty ? (
                                  <div className="care-place-unassigned">
                                      <span><AlertCircle size={16} /> No people selected</span>
                                      <button 
                                          onClick={() => handleAddMembersToZone(zone)}
                                          className="care-place-add-person"
                                      >
                                        Choose people <ChevronRight size={14} />
                                      </button>
                                  </div>
                                ) : (
                                  <div className="care-place-rule-line">
                                     <div className="care-place-person-names">
                                       <Users size={14} />
                                       <span>{zone.members.map(id => FRIENDS.find(friend => friend.id === id)?.name).filter(Boolean).join(', ') || 'Choose people'}</span>
                                     </div>
                                     <span className={`care-place-status ${zone.isMuted || zone.alerts.length === 0 ? 'is-muted' : ''}`}>{zone.isMuted ? 'Muted' : zone.alerts.length === 0 ? 'No alerts' : 'Alerts on'}</span>
                                  </div>
                                )}
                           </div>
                           <div className="care-place-events">
                             <span className={zone.alerts.includes('enter') ? 'is-active' : ''}><LogIn size={16} /> Arrival {zone.alerts.includes('enter') ? 'on' : 'off'}</span>
                             <span className={zone.alerts.includes('leave') ? 'is-active' : ''}><LogOut size={16} /> Departure {zone.alerts.includes('leave') ? 'on' : 'off'}</span>
                             {zone.alerts.includes('battery') && <span className="is-active"><Battery size={16} /> Battery on</span>}
                           </div>
                           <div className="care-place-actions">
                             <button type="button" onClick={() => handleEditZone(zone)}><Edit2 size={15} /> Edit place</button>
                             <button type="button" onClick={() => handleAddMembersToZone(zone)}>People &amp; alerts <ChevronRight size={16} /></button>
                           </div>
                        </div>
                      </div>
                    );
                  })}
             </div>
           )}
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        {deleteConfirmId && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-6 animate-in fade-in">
                <div className="bg-white w-full max-w-sm rounded-[32px] p-6 shadow-2xl scale-100 animate-in zoom-in-95">
                    <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
                        <Trash2 size={32} />
                    </div>
                    <h3 className="text-xl font-extrabold text-center text-slate-800 mb-2">Delete this place?</h3>
                    <p className="text-center text-slate-500 mb-8 text-sm leading-relaxed">
                        This removes the place and its arrival and departure rules.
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
      <div className="care-places circle-theme h-full flex flex-col relative">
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
          <div className="flex-1 flex flex-col bg-[var(--circle-cream)] animate-in slide-in-from-right-4 duration-300">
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
                          className="text-[14px] font-bold text-[var(--circle-accent)] px-2 py-1.5 active:scale-95 transition-transform"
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
                          className="w-9 h-9 flex items-center justify-center text-[var(--circle-accent)] bg-[var(--circle-sage)] rounded-full active:scale-95 transition-all mr-1"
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
                         Place alerts will appear here when location events are connected.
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
                                                    isSelected ? 'border-[var(--circle-accent)] bg-[var(--circle-sage)]' : 'border-slate-100'
                                                }`}
                                            >
                                                <div className="flex gap-4 items-start">
                                                    {isSelectMode && (
                                                        <div className="flex items-center justify-center h-10 shrink-0">
                                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                                                                isSelected ? 'bg-[var(--circle-accent)] border-[var(--circle-accent)]' : 'border-slate-300'
                                                            }`}>
                                                                {isSelected && <Check size={12} className="text-white" strokeWidth={3} />}
                                                            </div>
                                                        </div>
                                                    )}
                                                    
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                                                        notification.type === 'enter' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'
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
          <div className="flex-1 flex flex-col bg-[var(--circle-cream)] animate-in slide-in-from-bottom-8 duration-500">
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
                   <div className="w-[72px] h-[72px] bg-[var(--circle-sage)] rounded-[24px] flex items-center justify-center mx-auto mb-4 text-[var(--circle-accent)] border-[4px] border-white">
                      <HelpCircle size={36} strokeWidth={2.5} />
                   </div>
                   <h1 className="text-2xl font-extrabold text-slate-900 mb-2 tracking-tight">How it works</h1>
                   <p className="text-slate-500 text-[14px] leading-snug px-4 font-medium">
                      Place alerts let you choose where, who, and which arrival or departure matters to you.
                   </p>
                </div>

                <div className="space-y-0 relative flex-1">
                    {/* Vertical connecting line */}
                    <div className="absolute left-[20px] top-4 bottom-10 w-[2px] bg-slate-100"></div>
                    
                    {/* Step 1 */}
                    <div className="relative flex items-start gap-4 pb-6">
                       <div className="w-10 h-10 rounded-full bg-[var(--circle-accent)] flex items-center justify-center text-white shrink-0 relative z-10 shadow-md border-[3px] border-white">
                          <MapPin size={18} strokeWidth={2.5} />
                       </div>
                       <div className="pt-1.5">
                          <h3 className="font-extrabold text-slate-900 text-[15px] mb-1">1. Choose a place</h3>
                          <p className="text-slate-500 text-[13px] leading-snug font-medium">
                             Give a familiar place a name, choose its address, and set the alert area.
                          </p>
                       </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex items-start gap-4 pb-6">
                       <div className="w-10 h-10 rounded-full bg-[var(--circle-accent)] flex items-center justify-center text-white shrink-0 relative z-10 shadow-md border-[3px] border-white">
                          <UserPlus size={18} strokeWidth={2.5} />
                       </div>
                       <div className="pt-1.5">
                          <h3 className="font-extrabold text-slate-900 text-[15px] mb-1">2. Choose people</h3>
                          <p className="text-slate-500 text-[13px] leading-snug font-medium">
                             Choose friends or family members who share their location with you.
                          </p>
                       </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex items-start gap-4">
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3C8CFF] to-[#1176FF] flex items-center justify-center text-white shrink-0 relative z-10 shadow-md border-[3px] border-white">
                          <Bell size={18} strokeWidth={2.5} />
                       </div>
                       <div className="pt-1.5">
                          <h3 className="font-extrabold text-slate-900 text-[15px] mb-1">3. Choose moments</h3>
                          <p className="text-slate-500 text-[13px] leading-snug font-medium">
                             Set arrival, departure, or both for this place.
                          </p>
                       </div>
                    </div>
                </div>
                
                <div className="mt-4 pt-4">
                   <button 
                     onClick={() => setMode('LIST')}
                     className="circle-primary-action"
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
                 onClick={() => mode === 'CREATE_1' && initialFriendId ? onBack() : setMode(mode === 'CREATE_1' ? 'LIST' : peopleStepBackMode)}
                 className="w-11 h-11 flex items-center justify-center text-slate-800 bg-white rounded-full shadow-sm active:scale-95 transition-transform pointer-events-auto"
               >
                 <ArrowLeft size={22} strokeWidth={2.5}/>
               </button>
               
               <div className="w-11"></div> {/* Spacer to balance layout */}
            </div>

      {/* Wizard Content Card */}
      {/* STEP 1: Name, Type, Location, Radius (Combined) */}
      {mode === 'CREATE_1' && (
           <div className="flex-1 min-h-0 flex flex-col bg-[var(--circle-cream)]">
              <div className="relative w-full h-[190px] shrink-0 pointer-events-none">
                  <div 
                    className="care-place-map-preview w-full h-full relative"
                  >
                      <span className="care-place-map-caption">AREA PREVIEW · STEP 1 OF 2</span>
                      {/* Center Pin & Radius */}
                      <div className="absolute inset-0 flex items-center justify-center">
                          {/* Radius Circle */}
                          <div 
                             className="rounded-full border-2 border-dashed border-[var(--circle-accent)] bg-[var(--circle-sage)] opacity-80"
                             style={{ 
                               width: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`, 
                               height: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`,
                               transition: 'all 0.3s ease' 
                             }}
                          ></div>
                          
                          {/* Pin */}
                          <div className="absolute w-11 h-11 bg-[var(--circle-accent)] rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20">
                             <MapPin size={21} className="text-white" />
                          </div>
                      </div>
                  </div>
              </div>

              {/* Form Content */}
              <div className="care-place-form flex-1 min-h-0 px-6 pt-6 pb-8 overflow-y-auto bg-[var(--circle-cream)] relative z-10 rounded-t-[20px] -mt-4">
                  
                  {/* Preset and radius controls */}
                  <div className="mb-6 space-y-5">
                    <div>
                      <label className="mb-2 block text-[10px] font-extrabold tracking-wider text-slate-400">PLACE TYPE</label>
                      <div className="care-place-types">
                        {([
                          { value: 'home', label: 'Home' },
                          { value: 'work', label: 'Work' },
                          { value: 'school', label: 'School' },
                          { value: 'custom', label: 'Other' }
                        ] as Array<{ value: ZoneType; label: string }>).map(item => (
                          <button key={item.value} type="button" aria-pressed={tempZone.type === item.value} onClick={() => setTempZone({ ...tempZone, type: item.value })}>
                            {getIconForType(item.value, 16)} {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="mb-2 block text-[10px] font-extrabold tracking-wider text-slate-400">ALERT AREA</label>
                      <div className="rounded-[12px] border border-[var(--circle-line)] bg-white px-4 py-3">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500">Distance from this place</span>
                          <span className="rounded-md bg-[var(--circle-sage)] px-2 py-1 text-xs font-extrabold text-[var(--circle-accent)]">{tempZone.radius}m</span>
                        </div>
                        <div className="relative h-2 rounded-full bg-slate-200">
                          <div
                            className="absolute inset-y-0 left-0 rounded-full bg-[var(--circle-accent)]"
                            style={{ width: `${((tempZone.radius - 50) / 950) * 100}%` }}
                          />
                          <input
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={tempZone.radius}
                            onChange={(event) => setTempZone({ ...tempZone, radius: Number(event.target.value) })}
                            aria-label="Alert area radius"
                            className="absolute inset-0 z-10 h-2 w-full cursor-pointer appearance-none rounded-full bg-transparent accent-[var(--circle-accent)]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Zone name */}
                  <div className="mb-5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block tracking-wider">PLACE NAME</label>
                     <input 
                        type="text" 
                        placeholder="e.g. Home"
                        value={tempZone.name}
                        onChange={(e) => setTempZone({...tempZone, name: e.target.value})}
                        className="w-full h-[46px] px-4 rounded-[12px] border border-[var(--circle-line)] bg-white focus:border-[var(--circle-accent)] outline-none text-base text-[var(--circle-ink)] font-bold placeholder:text-slate-400 transition-all"
                     />
                  </div>

                  {/* Location Input (ReadOnly) */}
                  <div className="mb-8">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block tracking-wider">LOCATION</label>
                    <div 
                        className="flex items-center w-full h-[46px] border border-[var(--circle-line)] bg-white rounded-[12px] overflow-hidden transition-all hover:border-[var(--circle-accent)] cursor-pointer active:scale-[0.99]"
                        onClick={() => { if (!initialFriendId) setMode('SEARCH_LOCATION'); }}
                    >
                        <input 
                            type="text" 
                            value={tempZone.address || ''}
                            readOnly={!initialFriendId}
                            onChange={initialFriendId ? (event) => setTempZone({ ...tempZone, address: event.target.value }) : undefined}
                            placeholder={initialFriendId ? 'Enter a place or address' : 'Select a location'}
                            className="flex-1 h-full px-4 bg-transparent text-base text-slate-800 font-bold truncate focus:outline-none cursor-pointer placeholder:text-slate-400 placeholder:font-normal"
                        />
                        <div className="w-[46px] h-full flex items-center justify-center border-l border-[var(--circle-line)] shrink-0 text-[var(--circle-accent)] bg-white">
                            <MapPin size={20} strokeWidth={2.5} />
                        </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => { setPeopleStepBackMode('CREATE_1'); setMode('CREATE_2'); }}
                    disabled={!tempZone.name?.trim() || !tempZone.address?.trim()}
                    className={`w-full h-[52px] rounded-[77px] font-bold text-[15px] transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-1.5 ${
                        (tempZone.name?.trim() && tempZone.address?.trim())
                        ? 'bg-[var(--circle-accent)] text-white' 
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Choose people <ChevronRight size={16} strokeWidth={3} />
                  </button>
              </div>
           </div>
      )}

      {/* STEP 2: Members & Alerts */}
      {mode === 'CREATE_2' && (
           <div className="flex-1 flex flex-col bg-[var(--circle-cream)]">
              <div className="relative w-full h-[150px] shrink-0 pointer-events-none">
                  <div 
                    className="care-place-map-preview w-full h-full relative"
                  >
                      <span className="care-place-map-caption">PEOPLE &amp; MOMENTS · STEP 2 OF 2</span>
                      {/* Radius Preview Ring & Pin (Same as Step 1 but static/faded) */}
                      <div className="absolute inset-0 flex items-center justify-center">
                          <div 
                             className="rounded-full border-2 border-dashed border-[var(--circle-accent)] bg-[var(--circle-sage)] opacity-80"
                             style={{ 
                               width: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`, 
                               height: `${Math.min(180, Math.max(60, (tempZone.radius || 250) * 0.5))}px`,
                             }}
                          ></div>
                          <div className="absolute w-11 h-11 bg-[var(--circle-accent)] rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20">
                             <MapPin size={21} className="text-white" />
                          </div>
                      </div>
                      {/* Optional Overlay to differentiate steps slightly, removed for exact match */}
                  </div>
              </div>

              <div className="flex-1 min-h-0 relative z-10 w-full bg-[var(--circle-cream)] rounded-t-[20px] shadow-[0_-10px_40px_rgba(0,0,0,0.08)] flex flex-col pt-6 pb-8 -mt-4 overflow-y-auto">
                  <div className="px-6 flex flex-col animate-in fade-in duration-300">
                      <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Who and when?</h2>
                  <p className="text-sm text-slate-400 mb-6">Choose people and the moments you want to hear about.</p>

                  {/* Friend Selection */}
                  <div className="mb-6">
                     <label className="text-[10px] font-bold text-slate-400 uppercase mb-3 block tracking-wider">PEOPLE</label>
                     <div className="space-y-3">
                        {FRIENDS.length === 0 && <p className="text-sm text-slate-500">Add a friend first to set a place alert for them.</p>}
                        {FRIENDS.filter(friend => !initialFriendId || friend.id === initialFriendId).map(friend => {
                           const isSelected = tempZone.members?.includes(friend.id);
                           return (
                              <button
                                type="button"
                                key={friend.id}
                                aria-pressed={isSelected}
                                disabled={Boolean(initialFriendId)}
                                onClick={() => {
                                   const current = tempZone.members || [];
                                   const newMembers = isSelected ? current.filter(id => id !== friend.id) : [...current, friend.id];
                                   setTempZone({...tempZone, members: newMembers});
                                }}
                                className={`care-place-person-choice w-full flex items-center p-3 rounded-[13px] border cursor-pointer transition-all ${isSelected ? 'is-selected' : ''}`}
                              >
                                 <div className="care-place-person-avatar w-[38px] h-[38px] rounded-full flex items-center justify-center text-white text-sm font-bold mr-4">
                                    {friend.avatar}
                                 </div>
                                 <span className="font-bold text-[15px] text-slate-800 flex-1">{friend.name}</span>
                                 <div className={`care-place-choice-check w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'is-selected' : ''}`}>
                                    {isSelected && <Check size={14} className="text-white stroke-[3]" />}
                                 </div>
                              </button>
                           );
                        })}
                     </div>
                  </div>

                  {/* Notification Triggers */}
                  <div className="mb-8">
                     <label className="text-[10px] font-bold text-slate-400 uppercase mb-3 block tracking-wider">MOMENTS</label>
                     <div className="flex gap-3">
                        {[
                          { id: 'enter', label: 'Arrives', icon: <LogIn size={18}/> },
                          { id: 'leave', label: 'Leaves', icon: <LogOut size={18}/> }
                        ].map(opt => {
                           const isSelected = tempZone.alerts?.includes(opt.id as AlertType);
                           return (
                              <button
                                 type="button"
                                 key={opt.id}
                                 aria-pressed={isSelected}
                                 onClick={() => {
                                    const current = tempZone.alerts || [];
                                    const newAlerts = isSelected ? current.filter(a => a !== opt.id) : [...current, opt.id as AlertType];
                                    setTempZone({...tempZone, alerts: newAlerts});
                                 }}
                                 className={`care-place-moment-choice flex-1 py-4 rounded-[13px] border flex flex-col items-center justify-center gap-1.5 transition-all ${isSelected ? 'is-selected' : ''}`}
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
                        className="circle-primary-action"
                     >
                        <Check size={20} strokeWidth={3} />
                        {editingId ? 'Save place alert' : 'Create place alert'}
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

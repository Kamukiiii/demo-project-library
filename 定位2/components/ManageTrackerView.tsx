import React, { useState } from 'react';
import { ArrowLeft, Trash2, MapPin, QrCode, Edit2, ChevronRight, Share2, Phone, MessageCircle, X, Users, Bell, Check, UserPlus, Clock3, Activity, UserRoundX } from 'lucide-react';
import { TrackerData } from './MapView';

interface ManageTrackerViewProps {
  trackers: TrackerData[];
  onAcceptRequest?: (request: { id: string; name: string; initial: string; color: string }) => void;
  trackingMe?: any[]; // Kept for backward compatibility but unused
  onRemoveTracker: (id: string) => void;
  onRemoveTrackingMe?: (id: string) => void; // Kept for backward compatibility
  onBack: () => void;
  onNavigateToMap: () => void;
  onNavigateToInvite: () => void;
  showMapTab?: boolean;
  initialTab?: 'trackers' | 'tracking'; // Kept for interface compatibility
  hideTabs?: boolean; // Kept for interface compatibility
}

type PendingRequest = {
  id: string;
  name: string;
  initial: string;
  color: string;
  sent: string;
};

const ManageTrackerView: React.FC<ManageTrackerViewProps> = ({ 
    trackers, 
    onAcceptRequest,
    onRemoveTracker,
    onBack, 
    onNavigateToMap,
    onNavigateToInvite,
    showMapTab = false
}) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(null);
  const [pendingRequests, setPendingRequests] = useState<PendingRequest[]>([
    { id: 'request-maya', name: 'Maya', initial: 'M', color: 'from-fuchsia-400 to-purple-500', sent: 'Sent 1 hour ago' },
  ]);
  
    // Privacy States
  // ghostMode: true = I hide my location from them
  const [ghostMode, setGhostMode] = useState<Record<string, boolean>>({});
    // hiddenMode: true = I don't want to see them on my map
    const [hiddenMode, setHiddenMode] = useState<Record<string, boolean>>({});

    const [contacts, setContacts] = useState<Record<string, { remark?: string; phoneNumber?: string; whatsapp?: string }>>({});
    const [editingContactId, setEditingContactId] = useState<string | null>(null);
    const [draftRemark, setDraftRemark] = useState('');
    const [draftPhoneNumber, setDraftPhoneNumber] = useState('');
    const [draftWhatsApp, setDraftWhatsApp] = useState('');

    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const selectedFriend = selectedFriendId ? trackers.find(t => t.id === selectedFriendId) : null;

    const getDisplayName = (tracker: TrackerData) => {
        const remark = (contacts[tracker.id]?.remark ?? '').trim();
        return remark.length > 0 ? remark : tracker.name;
    };

    const showToast = (message: string) => {
        setToastMessage(message);
        window.setTimeout(() => setToastMessage(null), 2000);
    };

    const ToggleSwitch = ({ checked }: { checked: boolean }) => (
        <div
            className={`w-12 h-7 rounded-full p-1 transition-colors ${checked ? 'bg-blue-600' : 'bg-slate-200'}`}
            role="switch"
            aria-checked={checked}
        >
            <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-5' : 'translate-x-0'}`}
            />
        </div>
    );

  const handleDelete = () => {
    if (deleteId) {
      onRemoveTracker(deleteId);
      if (selectedFriendId === deleteId) setSelectedFriendId(null);
      setDeleteId(null);
    }
  };

  const toggleGhostMode = (id: string) => {
      setGhostMode(prev => {
          const nextValue = !prev[id];
          const friend = trackers.find(t => t.id === id);
          if (friend) showToast(nextValue ? `Location hidden from ${friend.name}` : `Location visible to ${friend.name}`);
          return {
              ...prev,
              [id]: nextValue
          };
      });
  };

  const toggleHiddenMode = (id: string) => {
      setHiddenMode(prev => ({
          ...prev,
          [id]: !prev[id]
      }));
  };

  const startEditContact = (id: string) => {
      const existing = contacts[id];
      setEditingContactId(id);
      setDraftRemark(existing?.remark ?? '');
      setDraftPhoneNumber(existing?.phoneNumber ?? '');
      setDraftWhatsApp(existing?.whatsapp ?? '');
  };

  const saveContact = () => {
      if (!editingContactId) return;

      const remark = draftRemark.trim().slice(0, 20);
      const phoneNumber = draftPhoneNumber.trim();
      const whatsapp = draftWhatsApp.trim();

      setContacts(prev => {
          const next = { ...prev };
          const payload: { remark?: string; phoneNumber?: string; whatsapp?: string } = {};
          if (remark.length > 0) payload.remark = remark;
          if (phoneNumber.length > 0) payload.phoneNumber = phoneNumber;
          if (whatsapp.length > 0) payload.whatsapp = whatsapp;

          if (Object.keys(payload).length === 0) {
              delete next[editingContactId];
              return next;
          }

          next[editingContactId] = payload;
          return next;
      });

      setEditingContactId(null);
      showToast('Saved');
  };

  return (
    <div className="h-full flex flex-col relative bg-[#fdf4ff] font-sans">
      {/* Map Background for aesthetic */}
      <div className="absolute inset-0 z-0 bg-white overflow-hidden pointer-events-none">
         <div className="absolute inset-0 opacity-40" style={{
             backgroundImage: 'repeating-linear-gradient(45deg, #f3e8ff 0, #f3e8ff 1px, transparent 0, transparent 50%)',
             backgroundSize: '20px 20px'
         }}></div>
         <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#fdf4ff] to-transparent"></div>
         <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-white via-white to-transparent"></div>
      </div>

      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex items-start gap-3 z-20">
         <button 
          onClick={() => {
            if (selectedFriendId) setSelectedFriendId(null);
            else onBack();
          }}
          className="w-10 h-10 -ml-2 hover:bg-white/80 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-[22px] leading-7 font-black text-slate-900 truncate">
                {selectedFriend ? getDisplayName(selectedFriend) : 'Trackers'}
            </h1>
            {!selectedFriend && <span className="shrink-0 rounded-full bg-blue-50 px-2 py-1 text-[10px] font-black text-blue-600">{trackers.length} ACTIVE</span>}
          </div>
          {!selectedFriend && <p className="mt-0.5 text-[11px] font-semibold text-slate-400">Your location circle</p>}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-24 no-scrollbar z-10">
         
         {trackers.length > 0 ? (
             selectedFriend ? (
                (() => {
                    const isGhost = !!ghostMode[selectedFriend.id];
                    const isHidden = !!hiddenMode[selectedFriend.id];
                    const contact = contacts[selectedFriend.id];
                    const remark = (contact?.remark ?? '').trim();
                    const showOriginalName = remark.length > 0 && remark !== selectedFriend.name;
                    return (
                        <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
                            <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${isGhost || isHidden ? 'from-slate-300 to-slate-400' : selectedFriend.color} flex items-center justify-center text-white font-extrabold text-[18px] shadow-sm`}>
                                        {selectedFriend.initial}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="font-extrabold text-slate-900 text-[18px] truncate">{getDisplayName(selectedFriend)}</div>
                                            <button
                                                type="button"
                                                onClick={() => startEditContact(selectedFriend.id)}
                                                className="w-10 h-10 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/70 flex items-center justify-center text-slate-600 active:scale-[0.98] transition-transform"
                                                aria-label="Edit contact"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                        </div>
                                        {showOriginalName && (
                                            <div className="text-[12px] font-medium text-slate-400 truncate mt-1">Original: {selectedFriend.name}</div>
                                        )}
                                        <div className="mt-2 space-y-1">
                                            {contact?.phoneNumber ? (
                                                <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-600">
                                                    <Phone size={14} className="text-slate-400" />
                                                    <span className="truncate">{contact.phoneNumber}</span>
                                                </div>
                                            ) : null}
                                            {contact?.whatsapp ? (
                                                <div className="flex items-center gap-2 text-[12px] font-semibold text-slate-600">
                                                    <MessageCircle size={14} className="text-slate-400" />
                                                    <span className="truncate">{contact.whatsapp}</span>
                                                </div>
                                            ) : null}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                                <button
                                    onClick={() => onNavigateToMap()}
                                    className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                            <MapPin size={18} />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[14px] font-extrabold text-slate-800">View on Map</div>
                                            <div className="text-[12px] font-medium text-slate-400">See this friend on the map</div>
                                        </div>
                                    </div>
                                    <ChevronRight size={18} className="text-slate-300" />
                                </button>

                                <div className="h-px bg-slate-100"></div>

                                <button
                                    onClick={() => toggleGhostMode(selectedFriend.id)}
                                    className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isGhost ? 'bg-orange-50 text-orange-600' : 'bg-slate-50 text-slate-600'}`}>
                                            <Share2 size={18} />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[14px] font-extrabold text-slate-800">Location Sharing</div>
                                            <div className="text-[12px] font-medium text-slate-400">{isGhost ? 'Hidden from this friend' : 'Visible to this friend'}</div>
                                        </div>
                                    </div>
                                    <ToggleSwitch checked={!isGhost} />
                                </button>

                                <div className="h-px bg-slate-100"></div>

                                <button
                                    onClick={() => toggleHiddenMode(selectedFriend.id)}
                                    className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isHidden ? 'bg-slate-100 text-slate-500' : 'bg-slate-50 text-slate-500'}`}>
                                            <MapPin size={18} />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[14px] font-extrabold text-slate-800">Location Tracking</div>
                                            <div className="text-[12px] font-medium text-slate-400">{isHidden ? 'Tracking off on your map' : 'Tracking on your map'}</div>
                                        </div>
                                    </div>
                                    <ToggleSwitch checked={!isHidden} />
                                </button>

                                <div className="h-px bg-slate-100"></div>

                                <button
                                    onClick={() => setDeleteId(selectedFriend.id)}
                                    className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                                            <Trash2 size={18} />
                                        </div>
                                        <div className="text-left">
                                            <div className="text-[14px] font-extrabold text-red-600">Remove Friend</div>
                                            <div className="text-[12px] font-medium text-red-400">Stop sharing locations with each other</div>
                                        </div>
                                    </div>
                                    <ChevronRight size={18} className="text-red-300" />
                                </button>
                            </div>
                        </div>
                    );
                })()
             ) : (
                (() => {
                    const recentTrackers = trackers.filter(tracker => tracker.lastUpdate === 'Just now' || tracker.id === '1');
                    const sectionTitle = (title: string, count: number, tone: 'amber' | 'blue' | 'slate') => {
                        const tones = {
                          amber: { badge: 'bg-amber-50 text-amber-600', icon: 'text-amber-500', Icon: Bell },
                          blue: { badge: 'bg-blue-50 text-blue-600', icon: 'text-blue-500', Icon: Clock3 },
                          slate: { badge: 'bg-slate-100 text-slate-600', icon: 'text-emerald-500', Icon: MapPin },
                        };
                        const SectionIcon = tones[tone].Icon;
                        return (
                          <div className="flex items-center gap-2 mb-2 px-1">
                            <SectionIcon size={15} strokeWidth={2.5} className={tones[tone].icon} aria-hidden="true" />
                            <h2 className="text-[14px] font-black text-slate-800">{title}</h2>
                            <span className={`min-w-6 h-5 px-2 rounded-full flex items-center justify-center text-[10px] font-black ${tones[tone].badge}`}>{count}</span>
                          </div>
                        );
                    };

                    return (
                      <div className="space-y-5 animate-in slide-in-from-bottom-4 duration-500">
                        {pendingRequests.length > 0 && <section>
                          {sectionTitle('Pending requests', pendingRequests.length, 'amber')}
                          <div className="space-y-2">
                            {pendingRequests.map(request => <div key={request.id} className="rounded-2xl bg-white border border-amber-100 border-l-4 border-l-amber-400 p-3 shadow-sm">
                              <div className="flex items-center gap-3">
                                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${request.color} flex items-center justify-center text-white font-black shrink-0`}>{request.initial}</div>
                                <div className="min-w-0 flex-1"><div className="text-[14px] font-black text-slate-900 truncate">{request.name}</div><div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400"><Clock3 size={12} /> {request.sent}</div></div>
                                <div className="flex items-center gap-1 shrink-0">
                                  <button type="button" aria-label={`Decline request from ${request.name}`} title="Decline" onClick={() => { setPendingRequests(current => current.filter(item => item.id !== request.id)); showToast('Request declined'); }} className="w-10 h-10 rounded-xl border border-slate-200 text-slate-400 flex items-center justify-center hover:border-slate-300 hover:text-slate-600 active:scale-95 transition-all"><X size={17} strokeWidth={2.5} /></button>
                                  <button type="button" aria-label={`Accept request from ${request.name}`} title="Accept" onClick={() => { onAcceptRequest?.(request); setPendingRequests(current => current.filter(item => item.id !== request.id)); showToast(`${request.name} added to your circle`); }} className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/25 hover:bg-blue-700 active:scale-95 transition-all"><Check size={17} strokeWidth={2.8} /></button>
                                </div>
                              </div>
                            </div>)}
                          </div>
                        </section>}

                        {recentTrackers.length > 0 && <section>
                          {sectionTitle('Recent', recentTrackers.length, 'blue')}
                          <div className="space-y-2">
                            {recentTrackers.map(tracker => <button key={tracker.id} type="button" onClick={() => setSelectedFriendId(tracker.id)} className="w-full flex items-center gap-3 rounded-2xl bg-blue-50/70 border border-blue-100 border-l-4 border-l-blue-400 p-3 text-left hover:bg-blue-50 active:scale-[0.99] transition-all">
                              <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${tracker.color} flex items-center justify-center text-white font-black`}>{tracker.initial}</div>
                              <div className="flex-1 min-w-0"><div className="text-[14px] font-black text-slate-900 truncate">{getDisplayName(tracker)}</div><div className="text-[11px] font-semibold text-blue-600">Added recently · Tap to view</div></div>
                              <ChevronRight size={18} className="text-blue-300" />
                            </button>)}
                          </div>
                        </section>}

                        <section>
                          {sectionTitle('Tracking', trackers.length, 'slate')}
                          {trackers.length > 0 ? <div className="space-y-2">{trackers.map(tracker => {
                            const isGhost = !!ghostMode[tracker.id];
                            const isHidden = !!hiddenMode[tracker.id];
                            return <button key={tracker.id} type="button" onClick={() => setSelectedFriendId(tracker.id)} className="w-full flex items-center gap-3 rounded-2xl bg-white border border-slate-100 border-l-4 border-l-emerald-400 p-3 text-left shadow-sm hover:border-blue-200 active:scale-[0.99] transition-all">
                              <div className="relative shrink-0"><div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${isGhost || isHidden ? 'from-slate-300 to-slate-400' : tracker.color} flex items-center justify-center text-white font-black`}>{tracker.initial}</div><span className={`absolute -right-1 -bottom-1 w-3.5 h-3.5 rounded-full border-2 border-white ${tracker.isOnline && !isHidden ? 'bg-emerald-400' : 'bg-slate-300'}`} /></div>
                              <div className="flex-1 min-w-0"><div className="text-[14px] font-black text-slate-900 truncate">{getDisplayName(tracker)}</div><div className="text-[11px] font-semibold text-slate-400 truncate">{isHidden ? 'Tracking paused' : tracker.address}</div><div className="mt-1 flex items-center gap-2"><span className="text-[10px] font-black text-slate-500">{tracker.battery}% battery</span><span className="text-[10px] font-semibold text-slate-400">{tracker.lastUpdate}</span></div></div>
                              <ChevronRight size={18} className="text-slate-300 shrink-0" />
                            </button>;
                          })}</div> : <div className="rounded-2xl bg-white border border-dashed border-slate-200 p-5 text-center"><div className="text-[13px] font-black text-slate-700">No trackers yet</div><div className="text-[11px] font-semibold text-slate-400 mt-1">Invite your first friend to get started.</div></div>}
                        </section>
                         <button type="button" onClick={onNavigateToInvite} className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 p-3.5 text-white shadow-lg shadow-blue-500/20 hover:from-blue-700 hover:to-cyan-600 active:scale-[0.99] transition-all">
                           <UserPlus size={18} />
                           <span className="text-[14px] font-black">Add a friend</span>
                         </button>
                      </div>
                    );
                })()
         )) : (
             <div className="flex flex-col items-center justify-center pt-12 animate-in fade-in zoom-in-95 duration-500">
                 <div className="relative w-48 h-48 mb-8">
                     <div className="absolute inset-0 bg-blue-50 rounded-full blur-2xl opacity-60"></div>
                     <div className="relative z-10 w-full h-full flex items-center justify-center">
                         <div className="relative">
                            <MapPin size={80} className="text-blue-500 fill-blue-100" />
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-blue-900/10 rounded-[100%] blur-sm"></div>
                         </div>
                     </div>
                 </div>
                 <h3 className="text-slate-900 font-extrabold text-[22px] mb-2 text-center">
                    No Connections
                 </h3>
                 <p className="text-slate-500 font-medium text-[14px] text-center px-6 mb-10 leading-relaxed">
                    Connect with friends to start mutually sharing your real-time locations securely.
                 </p>
                 <button 
                    onClick={onNavigateToInvite}
                    className="bg-slate-900 text-white font-bold h-[60px] px-10 rounded-[77px] active:scale-[0.98] transition-transform flex items-center gap-2 shadow-lg shadow-slate-900/20"
                 >
                     <QrCode size={20} />
                     Share My Code
                 </button>
             </div>
         )}

      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-[24px] p-6 shadow-2xl w-full max-w-sm animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-5 mx-auto text-red-500 shadow-inner">
                    <Trash2 size={28} />
                </div>
                
                <h3 className="text-[22px] font-extrabold text-slate-900 text-center mb-2">
                    Remove Friend?
                </h3>
                
                <p className="text-slate-500 text-center text-[14px] font-medium mb-8 leading-relaxed px-2">
                    Are you sure you want to remove this friend? <br/>
                    <span className="text-red-500 font-bold block mt-2">You will instantly stop sharing locations with each other.</span>
                </p>
                
                <div className="flex flex-col gap-3">
                    <button
                        onClick={handleDelete}
                        className="w-full h-[56px] bg-red-500 hover:bg-red-600 rounded-[28px] font-extrabold text-[16px] text-white transition-colors shadow-lg shadow-red-500/30"
                    >
                        Yes, Remove Friend
                    </button>
                    <button
                        onClick={() => setDeleteId(null)}
                        className="w-full h-[56px] bg-slate-100 hover:bg-slate-200 rounded-[28px] font-extrabold text-[16px] text-slate-600 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
      )}

      {editingContactId && selectedFriend && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-[24px] p-6 shadow-2xl w-full max-w-sm animate-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h3 className="text-[20px] font-extrabold text-slate-900">
                            Edit Info
                        </h3>
                        <p className="text-slate-500 text-[13px] font-semibold mt-1">
                            All fields are optional.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setEditingContactId(null)}
                        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
                        aria-label="Close"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="mt-5 space-y-3">
                    <div>
                        <div className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-2">Remark</div>
                        <input
                            type="text"
                            value={draftRemark}
                            onChange={(e) => setDraftRemark(e.target.value)}
                            placeholder={`Default: ${selectedFriend.name}`}
                            className="w-full h-[52px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-[16px] px-4 font-bold text-[14px] text-slate-900 outline-none transition-all placeholder:font-semibold placeholder:text-slate-400"
                            autoFocus
                            maxLength={20}
                        />
                    </div>

                    <div>
                        <div className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-2">Phone Number</div>
                        <input
                            type="tel"
                            value={draftPhoneNumber}
                            onChange={(e) => setDraftPhoneNumber(e.target.value)}
                            placeholder="Optional"
                            className="w-full h-[52px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-[16px] px-4 font-bold text-[14px] text-slate-900 outline-none transition-all placeholder:font-semibold placeholder:text-slate-400"
                        />
                    </div>

                    <div>
                        <div className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-2">WhatsApp</div>
                        <input
                            type="text"
                            value={draftWhatsApp}
                            onChange={(e) => setDraftWhatsApp(e.target.value)}
                            placeholder="Optional"
                            className="w-full h-[52px] bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-[16px] px-4 font-bold text-[14px] text-slate-900 outline-none transition-all placeholder:font-semibold placeholder:text-slate-400"
                        />
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                    <button
                        type="button"
                        onClick={saveContact}
                        className="w-full h-[56px] bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-[28px] font-extrabold text-[16px] text-white transition-colors shadow-lg shadow-blue-500/30"
                    >
                        Save
                    </button>
                    <button
                        type="button"
                        onClick={() => setEditingContactId(null)}
                        className="w-full h-[56px] bg-slate-100 hover:bg-slate-200 rounded-[28px] font-extrabold text-[16px] text-slate-600 transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
      )}

      {toastMessage && (
        <div className="absolute left-0 right-0 bottom-6 z-50 flex justify-center px-6 pointer-events-none animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="bg-slate-900/90 text-white text-[13px] font-bold px-4 py-3 rounded-2xl shadow-xl backdrop-blur-md">
                {toastMessage}
            </div>
        </div>
      )}

      {showMapTab && (
        <nav className="absolute inset-x-0 bottom-0 z-40 h-[68px] border-t border-slate-100 bg-white/95 px-4 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-md" aria-label="Map and friends management navigation">
          <div className="grid h-full grid-cols-2 gap-2">
              <button type="button" onClick={onNavigateToMap} className="flex min-h-[56px] flex-col items-center justify-center gap-1 text-slate-400 transition-colors hover:text-blue-600" aria-label="Open map">
                  <MapPin size={22} strokeWidth={2.2} />
                  <span className="text-[11px] font-bold">Map</span>
              </button>
              <button type="button" className="flex min-h-[56px] flex-col items-center justify-center gap-1 text-blue-600" aria-current="page">
                  <Users size={22} strokeWidth={2.4} />
                  <span className="text-[11px] font-extrabold">Friends</span>
              </button>
          </div>
      </nav>
      )}

    </div>
  );
};

export default ManageTrackerView;

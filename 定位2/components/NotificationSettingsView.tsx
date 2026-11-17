import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bell, BellOff, MapPin, User, ChevronDown, ChevronUp, Map, Home, Briefcase, GraduationCap } from 'lucide-react';

interface NotificationSettingsViewProps {
  onBack: () => void;
  hasNotificationPermission?: boolean;
  onRequestSystemPermission?: () => void;
}

// Mock Data
const FRIENDS = [
  { id: 'f1', name: 'Savannah', avatar: 'S', color: 'bg-cyan-500' },
  { id: 'f2', name: 'John Doe', avatar: 'J', color: 'bg-blue-500' },
  { id: 'f3', name: 'Mom', avatar: 'M', color: 'bg-blue-500' },
];

const ZONES = [
  { id: 'z1', name: 'Home', type: 'home', color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 'z2', name: 'School', type: 'school', color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 'z3', name: 'Office', type: 'work', color: 'text-orange-500', bg: 'bg-orange-50' },
];

const NotificationSettingsView: React.FC<NotificationSettingsViewProps> = ({ onBack, hasNotificationPermission = true, onRequestSystemPermission }) => {
  const [globalPush, setGlobalPush] = useState(hasNotificationPermission);
  const [activeTab, setActiveTab] = useState<'friends' | 'zones'>('friends');

  useEffect(() => {
    if (!hasNotificationPermission) setGlobalPush(false);
  }, [hasNotificationPermission]);
  
  // Expanded states
  const [expandedFriend, setExpandedFriend] = useState<string | null>('f1');
  const [expandedZone, setExpandedZone] = useState<string | null>('z1');

  // Mute States (Mock)
  // format: friendId_zoneId: boolean (true = muted)
  const [muteMatrix, setMuteMatrix] = useState<Record<string, boolean>>({
      'f2_z1': true // John Doe is muted in Home zone
  });
  
  // Global friend mute (true = muted)
  const [friendMutes, setFriendMutes] = useState<Record<string, boolean>>({});
  
  // Global zone mute (true = muted)
  const [zoneMutes, setZoneMutes] = useState<Record<string, boolean>>({});

  const toggleMatrix = (fId: string, zId: string) => {
      setMuteMatrix(prev => ({
          ...prev,
          [`${fId}_${zId}`]: !prev[`${fId}_${zId}`]
      }));
  };

  const getIconForType = (type: string, size = 20) => {
    switch(type) {
      case 'home': return <Home size={size} />;
      case 'work': return <Briefcase size={size} />;
      case 'school': return <GraduationCap size={size} />;
      default: return <MapPin size={size} />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 font-sans animate-in slide-in-from-right-4 duration-300">
      {/* Header */}
      <div className="pt-6 pb-4 px-4 bg-white border-b border-slate-100 shadow-sm sticky top-0 z-20 flex items-center">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center text-slate-800 rounded-full hover:bg-slate-100 active:scale-95 transition-all -ml-2"
        >
          <ArrowLeft size={24} strokeWidth={2.5} />
        </button>
        <h1 className="text-xl font-extrabold text-slate-900 ml-2">Notification Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-10">
          {hasNotificationPermission ? null : (
              <div className="px-4 pt-4">
                  <div className="bg-white rounded-[20px] shadow-sm border border-slate-100 p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                              <BellOff size={20} strokeWidth={2.5} />
                          </div>
                          <div>
                              <h3 className="font-extrabold text-slate-900 text-[15px]">Notifications Disabled</h3>
                              <p className="text-[12px] font-medium text-slate-500">Enable system notifications to manage alerts.</p>
                          </div>
                      </div>
                      <button
                          type="button"
                          onClick={onRequestSystemPermission}
                          disabled={!onRequestSystemPermission}
                          className="h-[40px] px-4 rounded-[14px] bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[13px] shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-transform"
                      >
                          Enable
                      </button>
                  </div>
              </div>
          )}

          {/* Global Master Switch */}
          <div className="bg-white p-5 mb-2 border-b border-slate-100">
              <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                          <Bell size={20} strokeWidth={2.5} />
                      </div>
                      <div>
                          <h3 className="font-extrabold text-slate-900 text-[16px]">Push Notifications</h3>
                          <p className="text-[12px] font-medium text-slate-500">Allow alerts on this device</p>
                      </div>
                  </div>
                  {/* Custom Toggle Switch */}
                  <button 
                      onClick={() => setGlobalPush(!globalPush)}
                      disabled={!hasNotificationPermission}
                      className={`w-12 h-7 rounded-full relative transition-colors duration-300 ${globalPush ? 'bg-blue-500' : 'bg-slate-200'}`}
                  >
                      <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${globalPush ? 'translate-x-5' : 'translate-x-0'}`}></div>
                  </button>
              </div>
          </div>

          {!globalPush ? (
              <div className="p-10 text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4">
                      <BellOff size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">Notifications Paused</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                      You won't receive any push alerts. Turn on Push Notifications to manage individual settings.
                  </p>
              </div>
          ) : (
              <>
                  {/* Tabs */}
                  <div className="px-4 py-3 sticky top-0 bg-slate-50 z-10">
                      <div className="flex bg-slate-200/70 p-1 rounded-[16px]">
                          <button 
                              onClick={() => setActiveTab('friends')}
                              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[12px] text-[13px] font-extrabold transition-all ${activeTab === 'friends' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                              <User size={16} />
                              By Friend
                          </button>
                          <button 
                              onClick={() => setActiveTab('zones')}
                              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[12px] text-[13px] font-extrabold transition-all ${activeTab === 'zones' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                              <Map size={16} />
                              By Zone
                          </button>
                      </div>
                  </div>

                  {/* Tab Content: By Friends */}
                  {activeTab === 'friends' && (
                      <div className="px-4 space-y-3 pb-8">
                          {FRIENDS.map(friend => {
                              const isExpanded = expandedFriend === friend.id;
                              const isGlobalMuted = friendMutes[friend.id];

                              return (
                                  <div key={friend.id} className="bg-white rounded-[20px] shadow-sm border border-slate-100 overflow-hidden transition-all">
                                      {/* Friend Header */}
                                      <div 
                                          className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 active:bg-slate-100 transition-colors"
                                          onClick={() => setExpandedFriend(isExpanded ? null : friend.id)}
                                      >
                                          <div className="flex items-center gap-3">
                                              <div className={`w-[42px] h-[42px] rounded-full ${friend.color} flex items-center justify-center text-white font-bold text-lg shadow-sm relative`}>
                                                  {friend.avatar}
                                                  {isGlobalMuted && (
                                                      <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                                                          <div className="bg-slate-100 rounded-full p-0.5 text-slate-400">
                                                              <BellOff size={10} />
                                                          </div>
                                                      </div>
                                                  )}
                                              </div>
                                              <div>
                                                  <h3 className={`font-extrabold text-[16px] ${isGlobalMuted ? 'text-slate-500' : 'text-slate-900'}`}>{friend.name}</h3>
                                                  <p className="text-[12px] font-medium text-slate-400">
                                                      {isGlobalMuted ? 'All zones muted' : 'Custom settings active'}
                                                  </p>
                                              </div>
                                          </div>
                                          <div className="flex items-center gap-3">
                                              {/* Master Mute Toggle for this friend */}
                                              <button 
                                                  onClick={(e) => {
                                                      e.stopPropagation();
                                                      setFriendMutes(prev => ({...prev, [friend.id]: !prev[friend.id]}));
                                                  }}
                                                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${isGlobalMuted ? 'bg-slate-100 text-slate-500' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                                              >
                                                  {isGlobalMuted ? <BellOff size={16} /> : <Bell size={16} />}
                                              </button>
                                              <div className="text-slate-300">
                                                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                              </div>
                                          </div>
                                      </div>

                                      {/* Friend Zones List */}
                                      {isExpanded && (
                                          <div className="bg-slate-50/50 border-t border-slate-100 p-2 space-y-1">
                                              {isGlobalMuted ? (
                                                  <div className="px-4 py-3 text-center text-sm font-medium text-slate-500">
                                                      Unmute {friend.name} to manage specific zones.
                                                  </div>
                                              ) : (
                                                  ZONES.map(zone => {
                                                      const isMuted = muteMatrix[`${friend.id}_${zone.id}`] || zoneMutes[zone.id];
                                                      const isZoneMasterMuted = zoneMutes[zone.id];
                                                      
                                                      return (
                                                          <div key={zone.id} className="flex items-center justify-between p-3 rounded-[12px] bg-white border border-slate-100">
                                                              <div className="flex items-center gap-3">
                                                                  <div className={`w-8 h-8 rounded-full ${zone.bg} ${zone.color} flex items-center justify-center`}>
                                                                      {getIconForType(zone.type, 14)}
                                                                  </div>
                                                                  <div>
                                                                      <h4 className="font-bold text-[14px] text-slate-800">{zone.name}</h4>
                                                                      {isZoneMasterMuted && (
                                                                          <p className="text-[10px] text-slate-400 font-medium">Zone is globally muted</p>
                                                                      )}
                                                                  </div>
                                                              </div>
                                                              <button 
                                                                  disabled={isZoneMasterMuted}
                                                                  onClick={() => toggleMatrix(friend.id, zone.id)}
                                                                  className={`w-11 h-6 rounded-full relative transition-colors duration-300 ${
                                                                      isZoneMasterMuted 
                                                                      ? 'bg-slate-200 opacity-50 cursor-not-allowed'
                                                                      : !isMuted 
                                                                          ? 'bg-blue-500' 
                                                                          : 'bg-slate-200'
                                                                  }`}
                                                              >
                                                                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${!isMuted ? 'translate-x-5' : 'translate-x-0'}`}></div>
                                                              </button>
                                                          </div>
                                                      )
                                                  })
                                              )}
                                          </div>
                                      )}
                                  </div>
                              );
                          })}
                      </div>
                  )}

                  {/* Tab Content: By Zone */}
                  {activeTab === 'zones' && (
                      <div className="px-4 space-y-3 pb-8">
                          {ZONES.map(zone => {
                              const isExpanded = expandedZone === zone.id;
                              const isGlobalMuted = zoneMutes[zone.id];

                              return (
                                  <div key={zone.id} className="bg-white rounded-[20px] shadow-sm border border-slate-100 overflow-hidden transition-all">
                                      {/* Zone Header */}
                                      <div 
                                          className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 active:bg-slate-100 transition-colors"
                                          onClick={() => setExpandedZone(isExpanded ? null : zone.id)}
                                      >
                                          <div className="flex items-center gap-3">
                                              <div className={`w-[42px] h-[42px] rounded-[14px] ${isGlobalMuted ? 'bg-slate-100 text-slate-400' : `${zone.bg} ${zone.color}`} flex items-center justify-center shadow-sm`}>
                                                  {getIconForType(zone.type, 20)}
                                              </div>
                                              <div>
                                                  <h3 className={`font-extrabold text-[16px] ${isGlobalMuted ? 'text-slate-500' : 'text-slate-900'}`}>{zone.name}</h3>
                                                  <p className="text-[12px] font-medium text-slate-400">
                                                      {isGlobalMuted ? 'All members muted' : 'Custom settings active'}
                                                  </p>
                                              </div>
                                          </div>
                                          <div className="flex items-center gap-3">
                                              {/* Master Mute Toggle for this zone */}
                                              <button 
                                                  onClick={(e) => {
                                                      e.stopPropagation();
                                                      setZoneMutes(prev => ({...prev, [zone.id]: !prev[zone.id]}));
                                                  }}
                                                  className={`w-9 h-9 rounded-[10px] flex items-center justify-center transition-colors ${isGlobalMuted ? 'bg-slate-100 text-slate-500' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
                                              >
                                                  {isGlobalMuted ? <BellOff size={16} /> : <Bell size={16} />}
                                              </button>
                                              <div className="text-slate-300">
                                                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                              </div>
                                          </div>
                                      </div>

                                      {/* Zone Members List */}
                                      {isExpanded && (
                                          <div className="bg-slate-50/50 border-t border-slate-100 p-2 space-y-1">
                                              {isGlobalMuted ? (
                                                  <div className="px-4 py-3 text-center text-sm font-medium text-slate-500">
                                                      Unmute {zone.name} zone to manage specific members.
                                                  </div>
                                              ) : (
                                                  FRIENDS.map(friend => {
                                                      const isMuted = muteMatrix[`${friend.id}_${zone.id}`] || friendMutes[friend.id];
                                                      const isFriendMasterMuted = friendMutes[friend.id];
                                                      
                                                      return (
                                                          <div key={friend.id} className="flex items-center justify-between p-3 rounded-[12px] bg-white border border-slate-100">
                                                              <div className="flex items-center gap-3">
                                                                  <div className={`w-8 h-8 rounded-full ${friend.color} flex items-center justify-center text-white text-[10px] font-bold`}>
                                                                      {friend.avatar}
                                                                  </div>
                                                                  <div>
                                                                      <h4 className="font-bold text-[14px] text-slate-800">{friend.name}</h4>
                                                                      {isFriendMasterMuted && (
                                                                          <p className="text-[10px] text-slate-400 font-medium">Friend is globally muted</p>
                                                                      )}
                                                                  </div>
                                                              </div>
                                                              <button 
                                                                  disabled={isFriendMasterMuted}
                                                                  onClick={() => toggleMatrix(friend.id, zone.id)}
                                                                  className={`w-11 h-6 rounded-full relative transition-colors duration-300 ${
                                                                      isFriendMasterMuted
                                                                      ? 'bg-slate-200 opacity-50 cursor-not-allowed'
                                                                      : !isMuted 
                                                                          ? 'bg-blue-500' 
                                                                          : 'bg-slate-200'
                                                                  }`}
                                                              >
                                                                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${!isMuted ? 'translate-x-5' : 'translate-x-0'}`}></div>
                                                              </button>
                                                          </div>
                                                      )
                                                  })
                                              )}
                                          </div>
                                      )}
                                  </div>
                              );
                          })}
                      </div>
                  )}

                  {/* Description moved to bottom */}
                  <div className="px-6 pt-2 pb-8 text-center">
                      <p className="text-[11px] font-medium text-slate-400 leading-relaxed">
                          You can customize notifications either by <span className="text-blue-500 font-bold">Friend</span> or by <span className="text-blue-500 font-bold">Zone</span>. The settings are synced automatically.
                      </p>
                  </div>
              </>
          )}

      </div>
    </div>
  );
};

export default NotificationSettingsView;

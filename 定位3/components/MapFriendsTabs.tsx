import React from 'react';
import { MapPin, Users } from 'lucide-react';

interface MapFriendsTabsProps {
  active: 'map' | 'friends';
  onMap?: () => void;
  onFriends?: () => void;
  overlay?: boolean;
}

const MapFriendsTabs: React.FC<MapFriendsTabsProps> = ({ active, onMap, onFriends, overlay = false }) => (
  <nav
    className={`family-map-nav ${overlay ? 'absolute inset-x-0 bottom-0 z-40' : 'relative shrink-0'} h-[68px] px-4 pb-[env(safe-area-inset-bottom)]`}
    aria-label="Map and friends navigation"
  >
    <div className="grid h-full grid-cols-2 gap-2">
      <button
        type="button"
        onClick={onMap}
        className={`flex min-h-[56px] flex-col items-center justify-center gap-1 ${active === 'map' ? 'family-map-nav-active' : ''}`}
        aria-current={active === 'map' ? 'page' : undefined}
      >
        <MapPin size={22} strokeWidth={active === 'map' ? 2.4 : 2.2} />
        <span className="text-[11px] font-bold">Map</span>
      </button>
      <button
        type="button"
        onClick={onFriends}
        className={`flex min-h-[56px] flex-col items-center justify-center gap-1 ${active === 'friends' ? 'family-map-nav-active' : ''}`}
        aria-label="Manage friends"
        aria-current={active === 'friends' ? 'page' : undefined}
      >
        <Users size={22} strokeWidth={active === 'friends' ? 2.4 : 2.2} />
        <span className="text-[11px] font-bold">Friends</span>
      </button>
    </div>
  </nav>
);

export default MapFriendsTabs;

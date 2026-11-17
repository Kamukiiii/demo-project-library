import React from 'react';
import { ArrowLeft, ChevronRight, Clock3, UserRoundPlus, Users } from 'lucide-react';
import type { TrackerData } from './MapView';

interface HistoryDetailsViewProps {
  friends: TrackerData[];
  hasFriends: boolean;
  onBack: () => void;
  onSelectFriend: (friend: TrackerData) => void;
  onManageFriends: () => void;
  onAddFriend: () => void;
}

const HistoryDetailsView: React.FC<HistoryDetailsViewProps> = ({ friends, hasFriends, onBack, onSelectFriend, onManageFriends, onAddFriend }) => (
  <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header">
      <button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button>
      <h1>History details</h1>
      <span />
    </header>
    <div className="subpage-scroll no-scrollbar">
      {friends.length > 0 && <p className="subpage-context">Choose a friend to view their shared location history.</p>}
      {friends.length ? (
        <div className="history-friend-list">
          {friends.map(friend => (
            <button type="button" className="history-friend-row" key={friend.id} onClick={() => onSelectFriend(friend)}>
              <span className="history-friend-avatar" style={{ backgroundColor: friend.color || undefined }}>{friend.initial || friend.name.charAt(0)}</span>
              <span className="history-friend-copy"><strong>{friend.name}</strong><small>{friend.address || 'Shared location'}</small></span>
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : (
        <div className="history-friend-empty">
          <span>{hasFriends ? <Clock3 size={27} /> : <Users size={27} />}</span>
          <h3>{hasFriends ? 'No shared locations yet' : 'No friends yet'}</h3>
          <p>{hasFriends ? 'Friends who share their location with you will appear here.' : 'Add a friend to start sharing locations and see their history here.'}</p>
          {hasFriends ? (
            <button type="button" className="subpage-primary" onClick={onManageFriends}><Users size={17} /> Manage friends</button>
          ) : (
            <button type="button" className="subpage-primary" onClick={onAddFriend}><UserRoundPlus size={17} /> Add friend</button>
          )}
        </div>
      )}
    </div>
  </div>
);

export default HistoryDetailsView;

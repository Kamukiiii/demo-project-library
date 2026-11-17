import React from 'react';
import { ArrowLeft, Inbox } from 'lucide-react';
import type { TrackerData } from './MapView';

interface FriendZoneInboxViewProps {
  tracker: TrackerData;
  onBack: () => void;
}

const FriendZoneInboxView: React.FC<FriendZoneInboxViewProps> = ({ tracker, onBack }) => (
  <div className="person-zone-inbox circle-theme h-full flex flex-col">
    <header className="person-zone-inbox-header">
      <button type="button" onClick={onBack} aria-label="Back to friend details"><ArrowLeft size={21} /></button>
      <h1>Place activity</h1>
      <span />
    </header>
    <div className="person-zone-inbox-body">
      <div className="person-zone-inbox-empty">
        <span><Inbox size={26} /></span>
        <h2>No activity yet</h2>
        <p>Arrival and departure updates for {tracker.name} will appear here when available.</p>
      </div>
    </div>
  </div>
);

export default FriendZoneInboxView;

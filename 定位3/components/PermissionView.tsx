import React from 'react';
import { ArrowLeft, Bell, Check, ChevronRight, MapPin, Navigation, ShieldCheck } from 'lucide-react';

interface PermissionViewProps {
  onBack: () => void;
  hasLocationPermission: boolean;
  hasBackgroundLocationPermission: boolean;
  hasNotificationPermission: boolean;
  onRequestLocation: () => void;
  onRequestBackground: () => void;
  onRequestNotification: () => void;
}

const PermissionView: React.FC<PermissionViewProps> = ({ onBack, hasLocationPermission, hasBackgroundLocationPermission, hasNotificationPermission, onRequestLocation, onRequestBackground, onRequestNotification }) => (
  <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>Permissions</h1><span /></header>
    <div className="subpage-scroll no-scrollbar">
      <div className="permission-note"><ShieldCheck size={19} /><span>Change these whenever you want. You can control each sharing direction from Friends.</span></div>
      <section className="subpage-section"><div className="subpage-section-heading"><h3>Location access</h3></div><div className="subpage-list">
        <button type="button" className="subpage-row" onClick={onRequestLocation}><span className="subpage-row-icon"><MapPin size={19} /></span><span className="subpage-row-copy"><strong>While using the app</strong><small>Show your position when the app is open</small></span><span className={`permission-state ${hasLocationPermission ? 'is-on' : ''}`}>{hasLocationPermission ? <><Check size={12} /> On</> : 'Off'}</span><ChevronRight size={16} /></button>
        <button type="button" className="subpage-row" onClick={onRequestBackground}><span className="subpage-row-icon"><Navigation size={19} /></span><span className="subpage-row-copy"><strong>Background location</strong><small>Keep sharing when the app is closed</small></span><span className={`permission-state ${hasBackgroundLocationPermission ? 'is-on' : ''}`}>{hasBackgroundLocationPermission ? <><Check size={12} /> On</> : 'Off'}</span><ChevronRight size={16} /></button>
      </div></section>
      <section className="subpage-section"><div className="subpage-section-heading"><h3>Alerts</h3></div><div className="subpage-list">
        <button type="button" className="subpage-row" onClick={onRequestNotification}><span className="subpage-row-icon"><Bell size={19} /></span><span className="subpage-row-copy"><strong>Notifications</strong><small>Friend requests and place alerts</small></span><span className={`permission-state ${hasNotificationPermission ? 'is-on' : ''}`}>{hasNotificationPermission ? <><Check size={12} /> On</> : 'Off'}</span><ChevronRight size={16} /></button>
      </div></section>
      <p className="subpage-footnote">Status shown here reflects this demo’s permission controls.</p>
    </div>
  </div>
);

export default PermissionView;

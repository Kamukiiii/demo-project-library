import React from 'react';
import { ArrowLeft, Bell, BellOff, MapPin, ShieldCheck, UserRoundPlus } from 'lucide-react';

interface NotificationSettingsViewProps {
  onBack: () => void;
  hasNotificationPermission?: boolean;
  onRequestSystemPermission?: () => void;
}

const NotificationSettingsView: React.FC<NotificationSettingsViewProps> = ({ onBack, hasNotificationPermission = false, onRequestSystemPermission }) => (
  <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>Notifications</h1><span /></header>
    <div className="subpage-scroll no-scrollbar">
      <div className={`notification-status ${hasNotificationPermission ? 'is-enabled' : ''}`}>
        <span className="notification-status-icon">{hasNotificationPermission ? <Bell size={23} /> : <BellOff size={23} />}</span>
        <span><strong>{hasNotificationPermission ? 'Notifications are on' : 'Notifications are off'}</strong><small>{hasNotificationPermission ? 'Your device can receive supported alerts.' : 'Enable access to receive friend requests and place alerts.'}</small></span>
        {!hasNotificationPermission && <button type="button" onClick={onRequestSystemPermission} disabled={!onRequestSystemPermission}>Enable</button>}
      </div>
      <section className="subpage-section"><div className="subpage-section-heading"><h3>Alert types</h3></div><div className="subpage-list">
        <div className="subpage-row"><span className="subpage-row-icon"><UserRoundPlus size={19} /></span><span className="subpage-row-copy"><strong>Friend requests</strong><small>Know when someone asks to connect</small></span></div>
        <div className="subpage-row"><span className="subpage-row-icon"><MapPin size={19} /></span><span className="subpage-row-copy"><strong>Place alerts</strong><small>Arrivals and departures you set for each place</small></span></div>
      </div></section>
      <div className="permission-note"><ShieldCheck size={19} /><span>Choose people and moments inside each place alert. Sharing controls live in Manage friends.</span></div>
      <p className="subpage-footnote">This demo does not send live push notifications.</p>
    </div>
  </div>
);

export default NotificationSettingsView;

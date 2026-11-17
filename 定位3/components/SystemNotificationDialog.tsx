import React from 'react';
import { Bell, X } from 'lucide-react';

interface SystemNotificationDialogProps { isOpen: boolean; onAllow: () => void; onDeny: () => void; }
const SystemNotificationDialog: React.FC<SystemNotificationDialogProps> = ({ isOpen, onAllow, onDeny }) => {
  if (!isOpen) return null;
  return <div className="circle-dialog-backdrop circle-theme" role="presentation" onClick={onDeny}><div className="circle-dialog" role="dialog" aria-modal="true" aria-labelledby="notification-prompt-title" onClick={event => event.stopPropagation()}>
    <button type="button" className="circle-dialog-close" onClick={onDeny} aria-label="Close"><X size={19} /></button>
    <span className="circle-dialog-icon"><Bell size={27} /></span><span className="circle-kicker">NOTIFICATIONS</span><h2 id="notification-prompt-title">Hear about the moments you choose</h2><p>Friend requests and place arrivals can appear as alerts when notifications are available.</p>
    <div className="circle-dialog-note">This demo changes its notification state only. It does not request operating system permission.</div>
    <button type="button" className="subpage-primary" onClick={onAllow}>Enable in demo</button><button type="button" className="circle-dialog-secondary" onClick={onDeny}>Not now</button>
  </div></div>;
};
export default SystemNotificationDialog;

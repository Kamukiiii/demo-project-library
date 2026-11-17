import React from 'react';
import { Bell, X } from 'lucide-react';

interface CustomNotificationDialogProps { isOpen: boolean; onClose: () => void; onEnable: () => void; }
const CustomNotificationDialog: React.FC<CustomNotificationDialogProps> = ({ isOpen, onClose, onEnable }) => {
  if (!isOpen) return null;
  return <div className="circle-dialog-backdrop circle-theme" role="presentation" onClick={onClose}><div className="circle-dialog" role="dialog" aria-modal="true" aria-labelledby="notification-reminder-title" onClick={event => event.stopPropagation()}>
    <button type="button" className="circle-dialog-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
    <span className="circle-dialog-icon"><Bell size={27} /></span><span className="circle-kicker">PLACE ALERTS</span><h2 id="notification-reminder-title">Keep your alerts visible</h2><p>Turn on demo notifications to preview friend request and place alert states.</p>
    <button type="button" className="subpage-primary" onClick={onEnable}>Enable in demo</button><button type="button" className="circle-dialog-secondary" onClick={onClose}>Maybe later</button>
  </div></div>;
};
export default CustomNotificationDialog;

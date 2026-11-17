import React from 'react';
import { Navigation, X } from 'lucide-react';

interface BackgroundLocationDialogProps { isOpen: boolean; onClose: () => void; onGrant: () => void; }
const BackgroundLocationDialog: React.FC<BackgroundLocationDialogProps> = ({ isOpen, onClose, onGrant }) => {
  if (!isOpen) return null;
  return <div className="circle-dialog-backdrop circle-theme" role="presentation" onClick={onClose}><div className="circle-dialog" role="dialog" aria-modal="true" aria-labelledby="background-prompt-title" onClick={event => event.stopPropagation()}>
    <button type="button" className="circle-dialog-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
    <span className="circle-dialog-icon"><Navigation size={27} /></span><span className="circle-kicker">BACKGROUND SHARING</span><h2 id="background-prompt-title">Keep sharing while away</h2><p>Background access supports location updates when the app is closed. You choose whether to allow it.</p>
    <div className="circle-dialog-note">Review the demo access options on the next screen.</div>
    <button type="button" className="subpage-primary" onClick={onGrant}>Review access</button><button type="button" className="circle-dialog-secondary" onClick={onClose}>Not now</button>
  </div></div>;
};
export default BackgroundLocationDialog;

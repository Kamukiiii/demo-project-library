import React from 'react';
import { MapPin, X } from 'lucide-react';

interface LocationPermissionDialogProps { isOpen: boolean; onClose: () => void; onGrant: () => void; }
const LocationPermissionDialog: React.FC<LocationPermissionDialogProps> = ({ isOpen, onClose, onGrant }) => {
  if (!isOpen) return null;
  return <div className="circle-dialog-backdrop circle-theme" role="presentation" onClick={onClose}><div className="circle-dialog" role="dialog" aria-modal="true" aria-labelledby="location-prompt-title" onClick={event => event.stopPropagation()}>
    <button type="button" className="circle-dialog-close" onClick={onClose} aria-label="Close"><X size={19} /></button>
    <span className="circle-dialog-icon"><MapPin size={27} /></span><span className="circle-kicker">LOCATION ACCESS</span><h2 id="location-prompt-title">Show your place on the map</h2><p>Location access helps you appear on the Family map while using the app. You can change it later.</p>
    <div className="circle-dialog-note">This demo updates its own permission state. It does not change your device's location settings.</div>
    <button type="button" className="subpage-primary" onClick={onGrant}>Enable in demo</button><button type="button" className="circle-dialog-secondary" onClick={onClose}>Not now</button>
  </div></div>;
};
export default LocationPermissionDialog;

import React from 'react';
import { ArrowLeft, Check, MapPin, Navigation, ShieldOff } from 'lucide-react';

type Access = 'always' | 'while_using' | 'ask' | 'deny';
interface SystemLocationSettingsViewProps { isOpen: boolean; onBack: () => void; currentPermissionState: Access; onSelectionChange: (state: Access) => void; }
const options: { value: Access; title: string; description: string; icon: React.ReactNode }[] = [
  { value: 'always', title: 'Background access', description: 'Continue sharing when the app is closed', icon: <Navigation size={19} /> },
  { value: 'while_using', title: 'While using the app', description: 'Share only while the app is open', icon: <MapPin size={19} /> },
  { value: 'deny', title: 'Location off', description: "Stop sharing this device's location", icon: <ShieldOff size={19} /> },
];
const SystemLocationSettingsView: React.FC<SystemLocationSettingsViewProps> = ({ isOpen, onBack, currentPermissionState, onSelectionChange }) => {
  if (!isOpen) return null;
  return <div className="subpage circle-theme h-full flex flex-col absolute inset-0 z-[100]">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>Location access</h1><span /></header>
    <div className="subpage-scroll no-scrollbar"><div className="subpage-intro"><span className="circle-kicker">DEMO CONTROLS</span><h2>Choose when to share</h2><p>Change how this demo presents your location. Your device settings stay unchanged.</p></div><div className="subpage-list">{options.map(option => <button type="button" key={option.value} className="subpage-row" onClick={() => onSelectionChange(option.value)} aria-pressed={currentPermissionState === option.value}><span className="subpage-row-icon">{option.icon}</span><span className="subpage-row-copy"><strong>{option.title}</strong><small>{option.description}</small></span>{currentPermissionState === option.value && <Check size={18} />}</button>)}</div><button type="button" className="subpage-primary lookup-continue" onClick={onBack}>Done</button></div>
  </div>;
};
export default SystemLocationSettingsView;

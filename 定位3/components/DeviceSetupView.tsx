import React, { useState } from 'react';
import { ArrowRight, Check, UserRound } from 'lucide-react';

interface DeviceSetupViewProps { onComplete: (name: string, avatar: { color: string; icon: string | null }) => void; }
const choices: Array<string | null> = [null, '♥', '✿', '☀', '★'];

const DeviceSetupView: React.FC<DeviceSetupViewProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState<string | null>(null);
  const cleanName = name.trim();
  return <div className="subpage circle-theme h-full flex flex-col">
    <div className="subpage-scroll no-scrollbar setup-scroll">
      <div className="subpage-intro"><span className="circle-kicker">WELCOME</span><h2>Start with your profile</h2><p>This is how your friends will recognize you when you connect.</p></div>
      <div className="profile-preview"><div className="profile-preview-avatar">{icon || cleanName.charAt(0).toUpperCase() || <UserRound size={30} />}</div><strong>{cleanName || 'Your name'}</strong><span>Your profile preview</span></div>
      <section className="profile-section"><label htmlFor="setup-name">YOUR NAME</label><input id="setup-name" value={name} onChange={event => setName(event.target.value)} maxLength={30} autoComplete="name" placeholder="What should friends call you?" /><small>You can change this later in Settings.</small></section>
      <section className="profile-section"><span className="profile-label">CHOOSE A SYMBOL</span><div className="profile-symbols">{choices.map((choice, index) => <button type="button" key={index} className={icon === choice ? 'is-selected' : ''} onClick={() => setIcon(choice)} aria-label={choice ? `Use ${choice} symbol` : 'Use initial'} aria-pressed={icon === choice}>{choice || cleanName.charAt(0).toUpperCase() || <UserRound size={20} />}{icon === choice && <Check size={11} className="profile-choice-check" />}</button>)}</div></section>
      <button type="button" className="subpage-primary setup-continue" disabled={cleanName.length < 2} onClick={() => onComplete(cleanName, { color: '', icon })}>Continue <ArrowRight size={18} /></button>
    </div>
  </div>;
};
export default DeviceSetupView;

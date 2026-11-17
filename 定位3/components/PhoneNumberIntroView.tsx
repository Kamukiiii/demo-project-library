import React, { useState } from 'react';
import { ArrowRight, Info, Smartphone } from 'lucide-react';

interface PhoneNumberIntroViewProps { onContinue: (phoneNumber: string) => void; onSkip: () => void; }

const PhoneNumberIntroView: React.FC<PhoneNumberIntroViewProps> = ({ onContinue, onSkip }) => {
  const [phone, setPhone] = useState('');
  const digits = phone.replace(/\D/g, '').slice(0, 15);
  return <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><span /><h1>Find a phone</h1><button type="button" className="lookup-skip" onClick={onSkip}>Skip</button></header>
    <div className="subpage-scroll no-scrollbar">
      <div className="subpage-intro"><span className="circle-kicker">PHONE LOOKUP</span><h2>Start with a number</h2><p>Enter a phone number to continue through the lookup flow.</p></div>
      <div className="lookup-icon"><Smartphone size={32} /></div>
      <label className="lookup-label" htmlFor="intro-phone">PHONE NUMBER</label>
      <div className="lookup-number-field"><span className="lookup-dial-code">+1</span><input id="intro-phone" type="tel" inputMode="numeric" value={digits} onChange={event => setPhone(event.target.value)} placeholder="201 555 0123" /></div>
      <button type="button" className="subpage-primary lookup-continue" disabled={digits.length < 7} onClick={() => onContinue(`+1${digits}`)}>Continue <ArrowRight size={18} /></button>
      <div className="lookup-note"><Info size={18} /><p>A phone number alone does not provide a person's GPS location. They must share their location with you.</p></div>
    </div>
  </div>;
};
export default PhoneNumberIntroView;

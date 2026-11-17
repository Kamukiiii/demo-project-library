import React, { useEffect, useState } from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

interface SOSViewProps { onCancel: () => void; }

const SOSView: React.FC<SOSViewProps> = ({ onCancel }) => {
  const [countdown, setCountdown] = useState(5);
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);
  return <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onCancel} aria-label="Back"><ArrowLeft size={21} /></button><h1>SOS preview</h1><span /></header>
    <div className="subpage-scroll sos-scroll no-scrollbar">
      <div className="subpage-intro"><span className="circle-kicker">SAFETY</span><h2>{countdown > 0 ? 'Preparing your alert' : 'Preview complete'}</h2><p>{countdown > 0 ? 'You can leave this screen at any time.' : 'This demo does not send an SOS alert to anyone.'}</p></div>
      <div className="sos-symbol"><span><ShieldAlert size={59} /></span><strong>{countdown > 0 ? countdown : 'SOS'}</strong></div>
      <div className="lookup-note"><ShieldAlert size={18} /><p>In the published app, SOS needs a configured contact and notification delivery. This preview has no delivery service connected.</p></div>
      <button type="button" className="subpage-primary" onClick={onCancel}>{countdown > 0 ? 'Cancel preview' : 'Back to map'}</button>
    </div>
  </div>;
};
export default SOSView;

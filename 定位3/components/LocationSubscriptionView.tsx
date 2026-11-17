import React, { useState } from 'react';
import { ArrowLeft, Check, Crown, ShieldCheck } from 'lucide-react';

interface LocationSubscriptionViewProps {
  phoneNumber: string;
  onBack: () => void;
  onContinue: () => void;
  onGoToTrack?: () => void;
  directExit?: boolean;
}

type Plan = 'weekly' | 'monthly';
const LocationSubscriptionView: React.FC<LocationSubscriptionViewProps> = ({ phoneNumber, onBack, onContinue, onGoToTrack }) => {
  const [plan, setPlan] = useState<Plan>('weekly');
  return <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>Plan options</h1><span /></header>
    <div className="subpage-scroll no-scrollbar">
      <div className="subpage-intro"><span className="circle-kicker">STEP 3 OF 4</span><h2>Choose how to continue</h2><p>Review the example plans for {phoneNumber}.</p></div>
      <div className="lookup-plan-hero"><span><Crown size={25} /></span><strong>Location features</strong><small>Shared locations, place alerts, and history when available.</small></div>
      <div className="lookup-plan-list"><div><Check size={16} /> Family map and friend sharing</div><div><Check size={16} /> Place arrival and departure alerts</div><div><Check size={16} /> Location history when recorded</div></div>
      <div className="subpage-section-heading"><span className="circle-kicker">EXAMPLE PRICING</span><h3>Select a plan</h3></div>
      <div className="lookup-plans"><button type="button" className={plan === 'weekly' ? 'is-selected' : ''} onClick={() => setPlan('weekly')} aria-pressed={plan === 'weekly'}><span><strong>Weekly</strong><small>$2.99 / week</small></span><i>{plan === 'weekly' && <Check size={14} />}</i></button><button type="button" className={plan === 'monthly' ? 'is-selected' : ''} onClick={() => setPlan('monthly')} aria-pressed={plan === 'monthly'}><span><strong>Monthly</strong><small>$9.99 / month</small></span><i>{plan === 'monthly' && <Check size={14} />}</i></button></div>
      <button type="button" className="subpage-primary lookup-continue" onClick={onContinue}>Continue preview</button>
      {onGoToTrack && <button type="button" className="lookup-secondary" onClick={onGoToTrack}>Go to Family map</button>}
      <div className="lookup-note"><ShieldCheck size={18} /><p>These are demo prices. Continuing does not start a purchase or reveal a phone's location.</p></div>
    </div>
  </div>;
};
export default LocationSubscriptionView;

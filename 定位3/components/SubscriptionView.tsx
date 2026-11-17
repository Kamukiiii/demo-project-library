import React, { useState } from 'react';
import { ArrowLeft, Check, Crown, MapPin, ShieldCheck } from 'lucide-react';

interface SubscriptionViewProps { onClose: () => void; onSuccess?: () => void; }

const SubscriptionView: React.FC<SubscriptionViewProps> = ({ onClose, onSuccess }) => {
  const [plan, setPlan] = useState<'trial' | 'yearly'>('trial');
  return <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onClose} aria-label="Close Premium"><ArrowLeft size={21} /></button><h1>Premium</h1><span /></header>
    <div className="subpage-scroll no-scrollbar">
      <div className="subpage-intro"><span className="circle-kicker">MORE WAYS TO STAY CLOSE</span><h2>Make room for more moments</h2><p>Explore the extra features available with a plan.</p></div>
      <div className="premium-hero"><span><Crown size={32} /></span><div><strong>Family map</strong><small>Friends · Places · Alerts</small></div><MapPin size={19} /></div>
      <div className="lookup-plan-list"><div><Check size={16} /> More location history when recorded</div><div><Check size={16} /> More place alerts and shared friends</div><div><Check size={16} /> Ad-free experience</div></div>
      <div className="subpage-section-heading"><span className="circle-kicker">PLAN PREVIEW</span><h3>Choose a plan</h3></div>
      <div className="lookup-plans"><button type="button" className={plan === 'trial' ? 'is-selected' : ''} onClick={() => setPlan('trial')} aria-pressed={plan === 'trial'}><span><strong>3-day trial</strong><small>€0.99, then €10.99 / month</small></span><i>{plan === 'trial' && <Check size={14} />}</i></button><button type="button" className={plan === 'yearly' ? 'is-selected' : ''} onClick={() => setPlan('yearly')} aria-pressed={plan === 'yearly'}><span><strong>Yearly</strong><small>€29.99 / year</small></span><i>{plan === 'yearly' && <Check size={14} />}</i></button></div>
      <button type="button" className="subpage-primary lookup-continue" onClick={() => onSuccess ? onSuccess() : onClose()}>Preview {plan === 'trial' ? 'trial' : 'yearly'} plan</button>
      <div className="lookup-note"><ShieldCheck size={18} /><p>Prices and activation are for this demo. This screen does not make an App Store purchase.</p></div>
    </div>
  </div>;
};
export default SubscriptionView;

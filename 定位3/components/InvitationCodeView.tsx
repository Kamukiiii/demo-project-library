import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, ShieldCheck, UserRoundPlus } from 'lucide-react';

interface InvitationCodeViewProps {
  onBack: () => void;
  onNavigateToInviteTracker?: () => void;
  initialCode?: string;
  onConnect?: (code: string) => void;
  variant?: 'default' | 'invited';
  inviterName?: string;
}
const normalizeCode = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
const InvitationCodeView: React.FC<InvitationCodeViewProps> = ({ onBack, onNavigateToInviteTracker, initialCode, onConnect, variant = 'default', inviterName }) => {
  const [code, setCode] = useState(normalizeCode(initialCode || ''));
  useEffect(() => setCode(normalizeCode(initialCode || '')), [initialCode]);
  const isInvited = variant === 'invited';
  return <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>{isInvited ? 'Friend invitation' : 'Enter friend code'}</h1><span /></header>
    <div className="subpage-scroll no-scrollbar">
      <div className="subpage-intro"><span className="circle-kicker">FRIENDS & SHARING</span><h2>{isInvited ? `${inviterName || 'A friend'} invited you` : 'Connect by code'}</h2><p>{isInvited ? 'Accept only if you want to share locations with this person.' : 'Enter the code they gave you to send a friend request.'}</p></div>
      <div className="invite-code-art"><span><UserRoundPlus size={34} /></span><small>{isInvited ? 'You decide' : 'Request first'}</small></div>
      <label className="lookup-label" htmlFor="friend-code">FRIEND CODE</label>
      <div className="invite-code-field"><input id="friend-code" value={code} onChange={event => setCode(normalizeCode(event.target.value))} maxLength={6} autoCapitalize="characters" autoCorrect="off" autoComplete="off" placeholder="6-character code" /><Copy size={18} aria-hidden="true" /></div>
      <div className="lookup-note"><ShieldCheck size={18} /><p>{isInvited ? 'Accepting starts sharing both ways by default. You can change either direction or remove the friend later.' : 'Sharing does not start when you send the request. The other person must accept first.'}</p></div>
      <button type="button" className="subpage-primary lookup-continue" disabled={code.length !== 6 || !onConnect} onClick={() => onConnect?.(code)}>{isInvited ? 'Accept invitation' : 'Send request'} <Check size={17} /></button>
      {onNavigateToInviteTracker && <button type="button" className="lookup-secondary" onClick={onNavigateToInviteTracker}>Share my code instead</button>}
    </div>
  </div>;
};
export default InvitationCodeView;

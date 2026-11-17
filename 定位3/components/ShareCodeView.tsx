import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, HelpCircle, QrCode, Share2, ShieldCheck } from 'lucide-react';
import * as QRCode from 'qrcode';
import { DEMO_INVITE_CODE, getDemoInviteLink } from './friendInvite';

interface ShareCodeViewProps { onBack: () => void; onNavigateToInvitationCode: () => void; onHelp?: () => void; senderName?: string; }
const ShareCodeView: React.FC<ShareCodeViewProps> = ({ onBack, onNavigateToInvitationCode, onHelp, senderName }) => {
  const [qrUrl, setQrUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const link = getDemoInviteLink(senderName);
  useEffect(() => { QRCode.toDataURL(link, { width: 240, margin: 2, color: { dark: '#172a46', light: '#ffffff' } }).then(setQrUrl).catch(() => setQrUrl('')); }, [link]);
  const copy = async (value: string) => { try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch {} };
  const share = async () => { if (navigator.share) { try { await navigator.share({ title: 'Family Map invitation', text: `Use my code ${DEMO_INVITE_CODE} to connect. Sharing starts after you accept the invitation.`, url: link }); return; } catch {} } await copy(link); };
  return <div className="subpage circle-theme h-full flex flex-col">
    <header className="subpage-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>Share my code</h1><span /></header>
    <div className="subpage-scroll no-scrollbar">
      <div className="subpage-intro"><span className="circle-kicker">FRIENDS & SHARING</span><h2>Invite someone you trust</h2><p>Send your link or code. They choose whether to connect.</p></div>
      <div className="share-qr-card"><div>{qrUrl ? <img src={qrUrl} alt="Invitation QR code" /> : <QrCode size={58} />}</div><strong>{DEMO_INVITE_CODE}</strong><small>SCAN OR ENTER THIS CODE</small></div>
      <div className="share-code-actions"><button type="button" onClick={() => copy(DEMO_INVITE_CODE)}><Copy size={18} /> {copied ? 'Copied' : 'Copy code'} {copied && <Check size={15} />}</button><button type="button" onClick={share}><Share2 size={18} /> Share link</button></div>
      <div className="lookup-note"><ShieldCheck size={18} /><p>Your friend can accept or decline. Sharing starts both ways only after acceptance, and either person can change it later.</p></div>
      <button type="button" className="lookup-secondary" onClick={onNavigateToInvitationCode}>I have a friend's code</button>
      {onHelp && <button type="button" className="lookup-secondary" onClick={onHelp}><HelpCircle size={16} /> How sharing works</button>}
    </div>
  </div>;
};
export default ShareCodeView;

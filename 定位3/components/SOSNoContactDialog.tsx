import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, QrCode, ScanLine, Share2, X } from 'lucide-react';
import * as QRCode from 'qrcode';
import { DEMO_INVITE_CODE, getDemoInviteLink } from './friendInvite';

interface SOSNoContactDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConnect: (code: string) => void;
  senderName?: string;
  context?: 'sos' | 'friends';
}

const normalizeCode = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);

const SOSNoContactDialog: React.FC<SOSNoContactDialogProps> = ({ isOpen, onClose, onConnect, senderName, context = 'sos' }) => {
  const [tab, setTab] = useState<'mine' | 'enter'>('mine');
  const [code, setCode] = useState('');
  const [qrUrl, setQrUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [scanHint, setScanHint] = useState('');
  const codeInput = useRef<HTMLInputElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const link = getDemoInviteLink(senderName);

  useEffect(() => {
    if (!isOpen) return;
    QRCode.toDataURL(link, { width: 220, margin: 2, color: { dark: '#172a46', light: '#ffffff' } })
      .then(setQrUrl).catch(() => setQrUrl(''));
  }, [isOpen, link]);

  useEffect(() => {
    if (isOpen) return;
    setTab('mine');
    setCode('');
    setScanHint('');
  }, [isOpen]);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setScanHint('Copy is unavailable here. You can share the link instead.');
    }
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Family Map invitation', text: `Use my code ${DEMO_INVITE_CODE} to connect.`, url: link });
        return;
      } catch { /* Fall back to copying the link. */ }
    }
    await copy(link);
  };

  const scanImage = async (file?: File) => {
    if (!file) return;
    try {
      const Detector = (window as Window & { BarcodeDetector?: new (options: { formats: string[] }) => { detect: (image: ImageBitmap) => Promise<{ rawValue: string }[]> } }).BarcodeDetector;
      if (!Detector) throw new Error('unsupported');
      const image = await createImageBitmap(file);
      const matches = await new Detector({ formats: ['qr_code'] }).detect(image);
      image.close();
      const raw = matches[0]?.rawValue || '';
      const parsed = raw.match(/[?#&]code=([a-z0-9]{6})/i)?.[1] || raw;
      const nextCode = normalizeCode(parsed);
      if (nextCode.length !== 6) throw new Error('missing-code');
      setCode(nextCode);
      setScanHint('Code found. Review it, then send the request.');
    } catch {
      setScanHint('Could not read a friend code. Enter the six-character code instead.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="circle-theme circle-modal-backdrop sos-connect-backdrop" role="presentation" onClick={onClose}>
      <div className="circle-modal sos-connect-sheet" role="dialog" aria-modal="true" aria-labelledby="sos-connect-title" onClick={event => event.stopPropagation()}>
        <div className="sos-connect-handle" aria-hidden="true" />
        <div className="circle-modal-head sos-connect-head">
          <span />
          <h2 id="sos-connect-title">Connect a friend</h2>
          <button type="button" aria-label="Close" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="sos-connect-tabs" role="tablist" aria-label="Friend connection options">
          <button type="button" role="tab" aria-selected={tab === 'mine'} className={tab === 'mine' ? 'is-active' : ''} onClick={() => setTab('mine')}><QrCode size={16} /> My Code</button>
          <button type="button" role="tab" aria-selected={tab === 'enter'} className={tab === 'enter' ? 'is-active' : ''} onClick={() => setTab('enter')}><ScanLine size={16} /> Enter Code</button>
        </div>

        {tab === 'mine' ? (
          <div className="sos-connect-body" role="tabpanel">
            <p>Share this code with someone you trust. They can accept your invitation to become a friend.</p>
            <div className="sos-connect-qr">{qrUrl ? <img src={qrUrl} alt="Your invitation QR code" /> : <QrCode size={78} />}</div>
            <div className="sos-connect-code-card"><div><small>MY CODE</small><strong>{DEMO_INVITE_CODE}</strong></div><button type="button" aria-label="Copy my code" onClick={() => copy(DEMO_INVITE_CODE)}>{copied ? <Check size={18} /> : <Copy size={18} />}</button></div>
            <button type="button" className="sos-connect-primary" onClick={share}><Share2 size={17} /> Share link</button>
          </div>
        ) : (
          <div className="sos-connect-body" role="tabpanel">
            <p>Enter your friend's six-character invitation code to send a request.</p>
            <label htmlFor="sos-friend-code">Invitation code</label>
            <div className="sos-connect-digits" onClick={() => codeInput.current?.focus()}>
              <input ref={codeInput} id="sos-friend-code" aria-label="Invitation code" value={code} onChange={event => setCode(normalizeCode(event.target.value))} maxLength={6} autoCapitalize="characters" autoCorrect="off" autoComplete="off" inputMode="text" />
              {Array.from({ length: 6 }, (_, index) => <span key={index} className={code[index] ? 'is-filled' : ''}>{code[index] || '–'}</span>)}
            </div>
            <button type="button" className="sos-connect-primary" disabled={code.length !== 6} onClick={() => onConnect(code)}>Send request <ArrowRight size={18} /></button>
            <div className="sos-connect-divider"><span>OR</span></div>
            <input ref={imageInput} className="sos-connect-file" type="file" accept="image/*" capture="environment" onChange={event => { void scanImage(event.target.files?.[0]); event.target.value = ''; }} />
            <button type="button" className="sos-connect-scan" onClick={() => {
              if (!('BarcodeDetector' in window)) { setScanHint('QR scanning is unavailable here. Enter the code above instead.'); return; }
              imageInput.current?.click();
            }}><ScanLine size={17} /> Scan code</button>
          </div>
        )}
        {scanHint && <p className="sos-connect-hint" role="status">{scanHint}</p>}
        <p className="sos-connect-footnote">{context === 'sos' ? 'SOS becomes available after your friend accepts. This demo does not send emergency alerts.' : 'Sharing starts only after your friend accepts. This demo stores requests on this device.'}</p>
      </div>
    </div>
  );
};

export default SOSNoContactDialog;

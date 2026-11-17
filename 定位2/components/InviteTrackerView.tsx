
import React, { useState } from 'react';
import { ArrowLeft, Copy, Share2, Check, Link2, QrCode } from 'lucide-react';
import * as QRCode from 'qrcode';

interface InviteTrackerViewProps {
  onBack: () => void;
  onNavigateToInvitationCode: () => void;
  onHelp?: () => void;
}

const InviteTrackerView: React.FC<InviteTrackerViewProps> = ({ onBack, onNavigateToInvitationCode, onHelp }) => {
  const code = "TRK001";
  const [copied, setCopied] = useState(false);
  const [sharedLink, setSharedLink] = useState<'ios' | 'android' | null>(null);
  const [sharedQr, setSharedQr] = useState(false);
  const [shareFallback, setShareFallback] = useState<null | { mode: 'ios' | 'android'; url: string } | { mode: 'qr'; url: string; fileName: string }>(null);

  const universalInviteLink = `${window.location.origin}/#invite?code=${encodeURIComponent(code)}&from=invited`;
  const iosDeferredLink = `${window.location.origin}/#ios-invite?code=${encodeURIComponent(code)}`;
  const androidDeferredLink = `${window.location.origin}/#android-invite?code=${encodeURIComponent(code)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const drawRoundedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  };

  const loadImage = (src: string) => {
    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image load failed'));
      img.src = src;
    });
  };

  const canShareFiles = (files: File[]) => {
    const nav = navigator as unknown as { canShare?: (data: { files: File[] }) => boolean };
    return typeof nav.canShare === 'function' ? nav.canShare({ files }) : false;
  };

  const trySystemShareLink = async (platform: 'ios' | 'android') => {
    const url = platform === 'ios' ? iosDeferredLink : androidDeferredLink;
    const text = `Use my code ${code} to connect and mutually share locations.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'CyanLocate', text, url });
        setSharedLink(platform);
        window.setTimeout(() => setSharedLink(null), 2000);
        return;
      } catch {
        return;
      }
    }
    setShareFallback({ mode: platform, url });
  };

  const generateInviteShareImage = async () => {
    const bg = '#FFFFFF';
    const width = 900;
    const height = 1200;

    const qrMain = await QRCode.toDataURL(universalInviteLink, {
      width: 520,
      margin: 1,
      color: { dark: '#0F172A', light: '#FFFFFF' }
    });
    const qrIOS = await QRCode.toDataURL(iosDeferredLink, {
      width: 220,
      margin: 1,
      color: { dark: '#0F172A', light: '#FFFFFF' }
    });
    const qrAndroid = await QRCode.toDataURL(androidDeferredLink, {
      width: 220,
      margin: 1,
      color: { dark: '#0F172A', light: '#FFFFFF' }
    });

    const [imgMain, imgIOS, imgAndroid] = await Promise.all([loadImage(qrMain), loadImage(qrIOS), loadImage(qrAndroid)]);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#0F172A';
    ctx.font = '900 44px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto';
    ctx.textAlign = 'center';
    ctx.fillText('CyanLocate', width / 2, 92);

    ctx.fillStyle = '#475569';
    ctx.font = '700 22px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto';
    ctx.fillText('Scan to open the invite', width / 2, 128);

    const cardX = 70;
    const cardY = 170;
    const cardW = width - cardX * 2;
    const cardH = 660;
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.stroke();

    const qrSize = 460;
    const qrX = width / 2 - qrSize / 2;
    const qrY = cardY + 44;
    ctx.fillStyle = '#F8FAFC';
    drawRoundedRect(ctx, qrX - 18, qrY - 18, qrSize + 36, qrSize + 36, 36);
    ctx.fill();
    ctx.drawImage(imgMain, qrX, qrY, qrSize, qrSize);

    ctx.fillStyle = '#0F172A';
    ctx.font = '900 54px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';
    ctx.fillText(code, width / 2, qrY + qrSize + 90);

    ctx.fillStyle = '#475569';
    ctx.font = '700 22px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto';
    ctx.fillText('Invite Code', width / 2, qrY + qrSize + 130);

    ctx.fillStyle = '#0F172A';
    ctx.font = '900 26px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto';
    ctx.textAlign = 'left';
    ctx.fillText('App Links', cardX, cardY + cardH + 70);

    const smallCardY = cardY + cardH + 98;
    const smallCardH = 240;
    const gap = 26;
    const colW = (cardW - gap) / 2;

    const drawLinkCard = (x: number, label: string, img: HTMLImageElement) => {
      drawRoundedRect(ctx, x, smallCardY, colW, smallCardH, 36);
      ctx.fillStyle = '#F8FAFC';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.stroke();

      const qr = 170;
      const qrCx = x + 26;
      const qrCy = smallCardY + 28;
      drawRoundedRect(ctx, qrCx - 10, qrCy - 10, qr + 20, qr + 20, 26);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.drawImage(img, qrCx, qrCy, qr, qr);

      ctx.fillStyle = '#0F172A';
      ctx.font = '900 20px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto';
      ctx.textAlign = 'left';
      ctx.fillText(label, x + 26, smallCardY + smallCardH - 24);
    };

    drawLinkCard(cardX, 'iOS', imgIOS);
    drawLinkCard(cardX + colW + gap, 'Android', imgAndroid);

    const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return null;
    return blob;
  };

  const trySystemShareQrImage = async () => {
    const blob = await generateInviteShareImage();
    if (!blob) return;

    const fileName = `cyanlocate-invite-${code}.png`;
    const file = new File([blob], fileName, { type: 'image/png' });
    const text = `Invite code: ${code}`;

    if (navigator.share && canShareFiles([file])) {
      try {
        await navigator.share({ title: 'CyanLocate', text, files: [file] });
        setSharedQr(true);
        window.setTimeout(() => setSharedQr(false), 2000);
        return;
      } catch {
        return;
      }
    }

    const url = URL.createObjectURL(blob);
    setShareFallback({ mode: 'qr', url, fileName });
  };

  return (
    <div className="h-full flex flex-col font-sans relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-indigo-100/70 to-blue-100/40 blur-3xl"></div>
      </div>

      <div className="px-5 pt-6 pb-2 flex items-center gap-3 relative z-10">
        <button 
          onClick={onBack}
          className="w-10 h-10 -ml-2 bg-transparent hover:bg-white/50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[20px] font-extrabold text-slate-900">Share My Code</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-0 flex flex-col items-center relative z-10">
        <div className="mt-1 mb-7 text-center">
          <p className="text-slate-600 font-semibold text-[13px] leading-snug">
            Share to <span className="font-extrabold text-indigo-700">mutually share</span> locations
          </p>
        </div>

        <div className="relative mb-8 animate-in zoom-in duration-500">
          <div className="absolute inset-0 bg-slate-900/5 rounded-[28px] blur-2xl"></div>
          <div className="relative w-[156px] h-[156px] rounded-[28px] bg-white border border-slate-100 shadow-[0_24px_60px_rgba(15,23,42,0.10)] flex items-center justify-center">
            <div className="absolute inset-4 rounded-[22px] border-2 border-dashed border-slate-200"></div>
            <div className="absolute top-7 left-7 w-6 h-6 rounded-lg border-2 border-slate-200 bg-white"></div>
            <div className="absolute top-7 right-7 w-6 h-6 rounded-lg border-2 border-slate-200 bg-white"></div>
            <div className="absolute bottom-7 left-7 w-6 h-6 rounded-lg border-2 border-slate-200 bg-white"></div>
            <div className="absolute bottom-8 right-8 grid grid-cols-2 gap-1 opacity-60">
              <div className="w-2.5 h-2.5 rounded bg-slate-200"></div>
              <div className="w-2.5 h-2.5 rounded bg-slate-200"></div>
              <div className="w-2.5 h-2.5 rounded bg-slate-200"></div>
              <div className="w-2.5 h-2.5 rounded bg-slate-200"></div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600"></div>
          </div>
        </div>

        <div className="w-full">
          <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest text-left mb-2">
            My Code
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full bg-slate-50 rounded-2xl border border-slate-200/70 px-5 py-4 flex items-center justify-between gap-4 active:scale-[0.99] transition-transform"
          >
            <span className="text-[24px] font-black text-slate-800 tracking-[0.24em] uppercase font-mono ml-2">
              {code}
            </span>
            <span className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
              copied ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-white border-slate-200 text-slate-500'
            }`}>
              {copied ? <Check size={18} strokeWidth={3} /> : <Copy size={18} />}
            </span>
          </button>

          <div className={`text-center text-[12px] font-semibold mt-3 ${copied ? 'text-emerald-600' : 'text-slate-500'}`}>
            {copied ? 'Copied to clipboard!' : 'Tap card to copy code'}
          </div>
        </div>

        <div className="w-full mt-7">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => trySystemShareLink('ios')}
              className="h-[52px] rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white font-extrabold text-[14px] flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-transform"
            >
              {sharedLink === 'ios' ? <Check size={18} strokeWidth={3} /> : <Share2 size={18} />}
              iOS Link
            </button>
            <button
              type="button"
              onClick={() => trySystemShareLink('android')}
              className="h-[52px] rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white font-extrabold text-[14px] flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-transform"
            >
              {sharedLink === 'android' ? <Check size={18} strokeWidth={3} /> : <Share2 size={18} />}
              Android Link
            </button>
          </div>

          <button
            type="button"
            onClick={trySystemShareQrImage}
            className="mt-3 w-full h-[52px] rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-extrabold text-[14px] flex items-center justify-center gap-2 active:scale-[0.99] transition-transform"
          >
            {sharedQr ? <Check size={18} strokeWidth={3} /> : <QrCode size={18} />}
            Copy QR Image
          </button>
        </div>

        <div className="h-7"></div>
      </div>

      <div className="flex-shrink-0 h-[175px] border-t border-slate-200 bg-white/60 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.35) 1px, transparent 1px)',
            backgroundSize: '12px 12px'
          }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <div>
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Advertisement</div>
            <div className="text-[12px] font-semibold text-slate-400 mt-1">Native Ad Area (175px)</div>
          </div>
        </div>
      </div>

      {shareFallback && (
        <div className="absolute inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex flex-col justify-end">
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => {
              if (shareFallback.mode === 'qr') URL.revokeObjectURL(shareFallback.url);
              setShareFallback(null);
            }}
            aria-label="Close"
          />
          <div className="relative z-10 bg-white rounded-t-[28px] px-5 pt-4 pb-6 shadow-2xl border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <div className="text-[14px] font-extrabold text-slate-900">Share</div>
              <button
                type="button"
                onClick={() => {
                  if (shareFallback.mode === 'qr') URL.revokeObjectURL(shareFallback.url);
                  setShareFallback(null);
                }}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {shareFallback.mode === 'qr' ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-[12px] font-bold text-slate-700">QR Image is ready</div>
                <div className="text-[12px] font-semibold text-slate-500 mt-1">Save or copy links</div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-700">
                    <Link2 size={20} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-extrabold text-slate-900">
                      {shareFallback.mode === 'ios' ? 'iOS Link' : 'Android Link'}
                    </div>
                    <div className="text-[12px] font-semibold text-slate-600 mt-1 break-all">
                      {shareFallback.url}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      shareFallback.mode === 'qr'
                        ? `${iosDeferredLink}\n${androidDeferredLink}`
                        : shareFallback.url
                    );
                  } catch {}
                  if (shareFallback.mode === 'qr') URL.revokeObjectURL(shareFallback.url);
                  setShareFallback(null);
                }}
                className="h-[52px] rounded-[18px] bg-white border border-slate-200 text-slate-900 font-extrabold active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
              >
                <Copy size={18} />
                Copy
              </button>
              {shareFallback.mode === 'qr' ? (
                <a
                  href={shareFallback.url}
                  download={shareFallback.fileName}
                  className="h-[52px] rounded-[18px] bg-gradient-to-br from-indigo-600 to-blue-600 text-white font-extrabold active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                  onClick={() => {
                    window.setTimeout(() => {
                      URL.revokeObjectURL(shareFallback.url);
                      setShareFallback(null);
                    }, 0);
                  }}
                >
                  <QrCode size={18} />
                  Save
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    window.open(shareFallback.url, '_blank');
                    setShareFallback(null);
                  }}
                  className="h-[52px] rounded-[18px] bg-gradient-to-br from-indigo-600 to-blue-600 text-white font-extrabold active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                >
                  <Share2 size={18} />
                  Open
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                if (shareFallback.mode === 'qr') URL.revokeObjectURL(shareFallback.url);
                setShareFallback(null);
              }}
              className="mt-4 w-full h-[52px] rounded-[18px] bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InviteTrackerView;

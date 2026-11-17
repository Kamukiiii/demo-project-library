
import React, { useRef, useState } from 'react';
import { ArrowLeft, ScanLine, ShieldAlert, Smartphone, Users } from 'lucide-react';

interface InvitationCodeViewProps {
  onBack: () => void;
  onNavigateToInviteTracker?: () => void;
  initialCode?: string;
  onConnect?: (code: string) => void;
  variant?: 'default' | 'invited';
  inviterName?: string;
}

const InvitationCodeView: React.FC<InvitationCodeViewProps> = ({ onBack, onNavigateToInviteTracker, initialCode, onConnect, variant = 'default', inviterName }) => {
  const [code, setCode] = useState('');
  const [isCodeFocused, setIsCodeFocused] = useState(false);
  const codeInputRef = useRef<HTMLInputElement>(null);
  const fillTimerRef = useRef<number | null>(null);
  const fillInProgressRef = useRef(false);

  // Validation
  const isValid = code.length >= 6; // Usually codes are 6 chars

  const normalizeCode = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);

  React.useEffect(() => {
    if (!initialCode) return;
    if (code.length > 0) return;
    const normalized = normalizeCode(initialCode);
    if (normalized.length === 0) return;
    if (variant !== 'invited') {
      setCode(normalized);
      return;
    }

    fillInProgressRef.current = true;
    setCode('');

    if (fillTimerRef.current) window.clearInterval(fillTimerRef.current);
    let i = 0;
    fillTimerRef.current = window.setInterval(() => {
      if (!fillInProgressRef.current) {
        if (fillTimerRef.current) window.clearInterval(fillTimerRef.current);
        fillTimerRef.current = null;
        return;
      }
      i += 1;
      setCode(normalized.slice(0, i));
      if (i >= normalized.length) {
        if (fillTimerRef.current) window.clearInterval(fillTimerRef.current);
        fillTimerRef.current = null;
        fillInProgressRef.current = false;
      }
    }, 120);
  }, [initialCode, variant]);

  React.useEffect(() => {
    return () => {
      if (fillTimerRef.current) window.clearInterval(fillTimerRef.current);
      fillTimerRef.current = null;
      fillInProgressRef.current = false;
    };
  }, []);

  return (
    <div className="h-full flex flex-col relative bg-white font-sans">

      {/* Header */}
      <div className="px-5 pt-6 pb-2 flex items-center gap-3 relative z-10">
         <button 
          onClick={onBack}
          className="w-10 h-10 -ml-2 bg-transparent hover:bg-white/50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[20px] font-extrabold text-slate-900">
          {variant === 'invited' ? 'Friend Invitation' : "Enter Friend's Code"}
        </h1>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 pb-20 relative z-10">
         {variant === 'invited' && (
            <div className="mt-2">
              <div className="w-full h-[120px] rounded-3xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 font-bold">
                Image
              </div>
              <div className="mt-5 text-[14px] font-extrabold text-slate-900">
                {(inviterName || 'A friend') + ' invited you to connect'}
              </div>
              <div className="mt-1 text-[12px] font-semibold text-slate-600 leading-relaxed">
                Connect to start sharing locations with each other.
              </div>
            </div>
         )}
         
         <style>{`
            @keyframes enterCodeDot {
              0%, 100% { opacity: 0.25; transform: translateY(0); }
              50% { opacity: 1; transform: translateY(-4px); }
            }
            @keyframes enterCodeFloat {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-6px); }
            }
         `}</style>

         <div className={`mt-6 flex items-center justify-center ${variant === 'invited' ? 'hidden' : ''}`}>
            <div className="relative w-[172px] h-[172px] flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-50 to-blue-50"></div>
                <div className="absolute inset-6 rounded-full bg-gradient-to-br from-white to-indigo-50 opacity-80"></div>

                <button
                    type="button"
                    onClick={() => alert("Simulate opening camera...")}
                    className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 active:scale-[0.98] transition-transform"
                >
                    <Smartphone size={22} className="text-slate-700" />
                </button>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-indigo-300" style={{ animation: 'enterCodeDot 1.2s ease-in-out infinite' }}></div>
                    <div className="w-1 h-1 rounded-full bg-indigo-300" style={{ animation: 'enterCodeDot 1.2s ease-in-out infinite 0.2s' }}></div>
                    <div className="w-1 h-1 rounded-full bg-indigo-300" style={{ animation: 'enterCodeDot 1.2s ease-in-out infinite 0.4s' }}></div>
                    <div className="absolute -top-6 text-indigo-400 text-[16px]" style={{ animation: 'enterCodeFloat 2.2s ease-in-out infinite' }}>✦</div>
                </div>

                <button
                    type="button"
                    onClick={() => codeInputRef.current?.focus()}
                    className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/25 flex items-center justify-center text-white active:scale-[0.98] transition-transform"
                >
                    <Users size={22} className="text-white" />
                </button>
            </div>
         </div>

         <div className="mt-8">
            <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest text-center">
                Friend Code
            </div>

            <div
                className="relative mt-4"
                onClick={() => codeInputRef.current?.focus()}
                role="group"
                aria-label="Friend code input"
            >
                <div className="grid grid-cols-6 gap-2">
                    {Array.from({ length: 6 }).map((_, index) => {
                        const char = code[index] ?? '';
                        const isActive = isCodeFocused && index === Math.min(code.length, 5);
                        return (
                            <div
                                key={index}
                                className={`h-[54px] rounded-2xl border flex items-center justify-center text-[18px] font-black font-mono shadow-sm transition-colors ${
                                    isActive ? 'border-indigo-500 bg-white' : 'border-slate-200 bg-white'
                                }`}
                            >
                                <span className={`${char ? 'text-slate-900' : 'text-slate-300'}`}>{char || '-'}</span>
                            </div>
                        );
                    })}
                </div>

                <input
                    ref={codeInputRef}
                    type="text"
                    value={code}
                    maxLength={6}
                    onFocus={() => setIsCodeFocused(true)}
                    onBlur={() => setIsCodeFocused(false)}
                    onChange={e => {
                        if (fillInProgressRef.current) fillInProgressRef.current = false;
                        setCode(normalizeCode(e.target.value));
                    }}
                    onPaste={(e) => {
                        const text = e.clipboardData.getData('text');
                        const normalized = normalizeCode(text || '');
                        if (normalized.length > 0) {
                            e.preventDefault();
                            if (fillInProgressRef.current) fillInProgressRef.current = false;
                            setCode(normalized);
                        }
                    }}
                    autoCapitalize="characters"
                    autoCorrect="off"
                    autoComplete="off"
                    inputMode="text"
                    className="absolute inset-0 w-full h-full opacity-0"
                    aria-label="Friend code"
                    autoFocus
                />
            </div>

            <div className="mt-6 flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-200"></div>
                <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                    Or
                </div>
                <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            <button
                onClick={() => alert("Simulate opening camera...")}
                type="button"
                className="mt-4 w-full h-[52px] rounded-2xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 text-indigo-700 text-[14px] font-extrabold flex items-center justify-center gap-2 transition-colors active:scale-[0.99]"
            >
                <ScanLine size={18} />
                Scan Code
            </button>

            <button
                type="button"
                disabled={!isValid}
                onClick={() => {
                    if (!isValid) return;
                    onConnect?.(code);
                }}
                className={`mt-10 mb-4 w-full h-[56px] rounded-[18px] font-extrabold text-[16px] transition-all duration-300 flex items-center justify-center gap-2 ${
                    isValid 
                    ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-xl shadow-blue-500/25 active:scale-[0.98]' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
            >
                Connect
            </button>
         </div>

         <div className="mt-2 rounded-2xl bg-slate-100 border border-slate-200 px-3.5 py-2.5 flex items-center gap-2 text-slate-700">
            <ShieldAlert size={15} className="text-slate-600 shrink-0" />
            <div className="text-[11px] font-semibold">
                You can stop sharing anytime.
            </div>
         </div>

      </div>

    </div>
  );
};

export default InvitationCodeView;

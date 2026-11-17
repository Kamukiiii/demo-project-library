import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, ChevronRight, Download, Loader2, ShieldCheck, Star } from 'lucide-react';

interface InvitedFlowViewProps {
  onBack: () => void;
  inviteCode?: string;
}

type Step = 'gp_store' | 'installed';

const InvitedFlowView: React.FC<InvitedFlowViewProps> = ({ onBack, inviteCode = 'TRK001' }) => {
  const [step, setStep] = useState<Step>('gp_store');
  const [isInstalling, setIsInstalling] = useState(false);
  const [progress, setProgress] = useState(0);

  const normalizedCode = useMemo(() => inviteCode.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6), [inviteCode]);

  const startInstall = () => {
    if (isInstalling || step === 'installed') return;
    setIsInstalling(true);
    setProgress(0);

    const duration = 2200;
    const interval = 40;
    const steps = Math.ceil(duration / interval);
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      const next = Math.min(100, Math.round((i / steps) * 100));
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setIsInstalling(false);
          setStep('installed');
        }, 350);
      }
    }, interval);
  };

  const openApp = () => {
    const targetHash = `#android-invite?code=${encodeURIComponent(normalizedCode)}&from=invited&inviter=${encodeURIComponent('Alice')}`;
    if (window.location.hash === targetHash) {
      window.location.hash = '#_';
      window.setTimeout(() => {
        window.location.hash = targetHash;
      }, 0);
      return;
    }
    window.location.hash = targetHash;
  };

  return (
    <div className="h-full flex flex-col bg-white font-sans relative">
      <div className="absolute top-0 left-0 right-0 h-[260px] bg-gradient-to-b from-[#f4f9ff] to-white pointer-events-none"></div>

      <div className="relative z-10 px-4 pt-4 pb-3 flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/70 hover:bg-white border border-slate-200 flex items-center justify-center text-slate-800 transition-colors shadow-sm"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="text-[14px] font-extrabold text-slate-900">Google Play</div>
        <div className="w-10 h-10"></div>
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto px-4 pb-10">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-black text-[18px] shadow-lg shadow-blue-600/20">
                L
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-[16px] font-extrabold text-slate-900 truncate">Locate - Smart Tracker</div>
                <div className="text-[12px] font-semibold text-slate-600 mt-0.5 truncate">Locate Studio · Tools</div>

                <div className="mt-2 flex items-center gap-2 text-[12px] font-semibold text-slate-600">
                  <div className="flex items-center gap-1 text-slate-700">
                    <span className="font-black">4.7</span>
                    <Star size={14} className="text-amber-500" fill="currentColor" />
                  </div>
                  <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                  <div>10M+</div>
                  <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                  <div>Rated 3+</div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Invite</div>
                <div className="text-[13px] font-black text-slate-900 mt-1">{normalizedCode}</div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Verified</div>
                <div className="mt-1 flex items-center gap-1.5 text-[12px] font-extrabold text-emerald-700">
                  <ShieldCheck size={14} />
                  Safe
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2">
                <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Size</div>
                <div className="text-[13px] font-black text-slate-900 mt-1">28 MB</div>
              </div>
            </div>

            <div className="mt-4">
              {step === 'installed' ? (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={openApp}
                    className="h-[48px] rounded-[18px] bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[14px] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                  >
                    <CheckCircle2 size={18} />
                    Open
                  </button>
                  <button
                    type="button"
                    className="h-[48px] rounded-[18px] bg-white border border-slate-300 text-slate-800 font-extrabold text-[14px] active:scale-[0.98] transition-transform"
                    onClick={() => {
                      setStep('gp_store');
                      setProgress(0);
                      setIsInstalling(false);
                    }}
                  >
                    Uninstall
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={startInstall}
                  disabled={isInstalling}
                  className={`w-full h-[52px] rounded-[18px] font-extrabold text-[15px] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 ${
                    isInstalling ? 'bg-slate-200 text-slate-600 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20'
                  }`}
                >
                  {isInstalling ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Installing… {progress}%
                    </>
                  ) : (
                    <>
                      <Download size={18} />
                      Install
                    </>
                  )}
                </button>
              )}

              {isInstalling && (
                <div className="mt-3 h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-emerald-600 transition-all" style={{ width: `${progress}%` }}></div>
                </div>
              )}
            </div>
          </div>

          <div className="px-4 py-3 border-t border-slate-100 bg-white">
            <div className="flex items-center justify-between">
              <div className="text-[12px] font-extrabold text-slate-900">Screenshots</div>
              <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                See all <ChevronRight size={14} />
              </div>
            </div>
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-[120px] h-[210px] rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 border border-slate-200 shrink-0"></div>
              ))}
            </div>
          </div>

          <div className="px-4 py-4 border-t border-slate-100 bg-slate-50">
            <div className="text-[12px] font-extrabold text-slate-900">About this app</div>
            <div className="text-[12px] font-semibold text-slate-600 mt-2 leading-relaxed">
              Install to accept the invite. After opening the app, the invite code will be filled automatically.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvitedFlowView;

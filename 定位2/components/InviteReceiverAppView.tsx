import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Loader2, MapPin } from 'lucide-react';
import InvitationCodeView from './InvitationCodeView';

interface InviteReceiverAppViewProps {
  onBack: () => void;
  inviteCode?: string;
}

type ReceiverScenario = 'new_user' | 'existing_user';
type Step = 'gate' | 'enter' | 'binding' | 'success' | 'onboarding' | 'tracking';

const InviteReceiverAppView: React.FC<InviteReceiverAppViewProps> = ({ onBack, inviteCode = 'TRK001' }) => {
  const [scenario, setScenario] = useState<ReceiverScenario>('new_user');
  const [step, setStep] = useState<Step>('gate');
  const [pendingCode, setPendingCode] = useState<string | null>(null);

  const normalizedCode = useMemo(() => inviteCode.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6), [inviteCode]);

  useEffect(() => {
    if (step !== 'binding') return;
    const t = window.setTimeout(() => setStep('success'), 900);
    return () => window.clearTimeout(t);
  }, [step]);

  useEffect(() => {
    if (step !== 'success') return;
    const t = window.setTimeout(() => {
      setStep(scenario === 'new_user' ? 'onboarding' : 'tracking');
    }, 900);
    return () => window.clearTimeout(t);
  }, [scenario, step]);

  const resetToEnter = (nextScenario: ReceiverScenario) => {
    setScenario(nextScenario);
    setPendingCode(null);
    setStep('enter');
  };

  if (step === 'enter' || step === 'binding') {
    return (
      <div className="h-full relative">
        <InvitationCodeView
          initialCode={normalizedCode}
          onBack={() => setStep('gate')}
          onConnect={(code) => {
            setPendingCode(code);
            setStep('binding');
          }}
        />

        {step === 'binding' && (
          <div className="absolute inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center px-6">
            <div className="w-full max-w-[320px] bg-white rounded-3xl border border-slate-100 shadow-2xl p-5">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                <Loader2 className="animate-spin" size={22} />
              </div>
              <div className="text-[16px] font-extrabold text-slate-900">Connecting…</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-1">
                Verifying code <span className="font-black text-slate-900">{pendingCode || normalizedCode}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white font-sans relative">
      <div className="absolute top-0 left-0 right-0 h-[240px] bg-gradient-to-b from-[#fdf4ff] to-white pointer-events-none"></div>

      <div className="px-5 pt-6 pb-2 flex items-center gap-3 relative z-10">
        <button
          onClick={onBack}
          className="w-10 h-10 -ml-2 bg-transparent hover:bg-white/50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-[20px] font-extrabold text-slate-900">
          {step === 'gate' ? 'Open Invite' : step === 'success' ? 'Connected' : step === 'onboarding' ? 'Finish Setup' : 'Tracking'}
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-10 relative z-10">
        {step === 'gate' && (
          <div className="mt-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5">
              <div className="text-[16px] font-extrabold text-slate-900">Invited to connect</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-1">
                This simulates the receiver opening the shared link and arriving in the app.
              </div>

              <div className="mt-5 text-[10px] font-extrabold text-slate-600 uppercase tracking-widest">
                Scenario
              </div>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => resetToEnter('new_user')}
                  className="h-[52px] rounded-2xl bg-white border border-slate-300 text-slate-800 font-extrabold text-[14px] active:scale-[0.98] transition-transform"
                >
                  New user
                </button>
                <button
                  type="button"
                  onClick={() => resetToEnter('existing_user')}
                  className="h-[52px] rounded-2xl bg-white border border-slate-300 text-slate-800 font-extrabold text-[14px] active:scale-[0.98] transition-transform"
                >
                  Existing user
                </button>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-[12px] font-semibold text-slate-700 break-all">
                Invite code: <span className="font-black text-slate-900">{normalizedCode}</span>
              </div>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="mt-10 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-[28px] bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-sm border border-emerald-200">
              <CheckCircle2 size={34} />
            </div>
            <div className="text-[20px] font-extrabold text-slate-900 mt-4">Binding successful</div>
            <div className="text-[13px] font-semibold text-slate-600 mt-2 max-w-[320px]">
              You are now connected. Redirecting to the next step…
            </div>
          </div>
        )}

        {step === 'onboarding' && (
          <div className="mt-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5">
              <div className="text-[16px] font-extrabold text-slate-900">Complete onboarding</div>
              <div className="text-[13px] font-semibold text-slate-600 mt-1">
                If the receiver hasn’t finished setup, route here first.
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <div className="text-[13px] font-extrabold text-slate-900">1. Location permission</div>
                  <div className="text-[12px] font-semibold text-slate-600 mt-1">Required to share locations.</div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                  <div className="text-[13px] font-extrabold text-slate-900">2. Notifications (optional)</div>
                  <div className="text-[12px] font-semibold text-slate-600 mt-1">Get safety and update alerts.</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('tracking')}
                className="mt-6 w-full h-[56px] rounded-[77px] bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[16px] shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-transform"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 'tracking' && (
          <div className="mt-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center font-extrabold">
                  T
                </div>
                <div className="min-w-0">
                  <div className="text-[16px] font-extrabold text-slate-900">Tracking enabled</div>
                  <div className="text-[12px] font-semibold text-slate-600 mt-0.5">
                    You can now see each other’s location.
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-3xl bg-slate-50 border border-slate-200 overflow-hidden">
                <div className="h-36 bg-gradient-to-br from-slate-200 to-slate-100 relative">
                  <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #a78bfa 0, transparent 45%), radial-gradient(circle at 80% 60%, #fb7185 0, transparent 45%)' }}></div>
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-2 rounded-2xl border border-white/60 shadow-sm flex items-center gap-2">
                    <MapPin size={16} className="text-blue-600" />
                    <div className="text-[12px] font-bold text-slate-800">Manhattan, NY</div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-[12px] font-semibold text-slate-600">Next</div>
                  <div className="text-[14px] font-extrabold text-slate-900 mt-1">Go to Track page</div>
                  <button
                    type="button"
                    onClick={() => setStep('gate')}
                    className="mt-4 w-full h-[52px] rounded-2xl bg-white border border-slate-300 text-slate-800 font-extrabold active:scale-[0.98] transition-transform"
                  >
                    Restart demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InviteReceiverAppView;


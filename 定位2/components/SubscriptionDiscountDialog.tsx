import React, { useEffect, useMemo, useState } from 'react';
import { Check, CreditCard, Percent, X } from 'lucide-react';

interface SubscriptionDiscountDialogProps {
  isOpen: boolean;
  durationSeconds?: number;
  weeklyPrice?: number;
  onAccept: () => void;
  onReject: () => void;
  onExpire: () => void;
}

const SubscriptionDiscountDialog: React.FC<SubscriptionDiscountDialogProps> = ({
  isOpen,
  durationSeconds = 300,
  weeklyPrice = 2.99,
  onAccept,
  onReject,
  onExpire
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState(durationSeconds);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setRemainingSeconds(durationSeconds);
    setShowPayment(false);
    const id = window.setInterval(() => {
      setRemainingSeconds(prev => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [durationSeconds, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    if (remainingSeconds <= 0) onExpire();
  }, [isOpen, onExpire, remainingSeconds]);

  const timerText = useMemo(() => {
    const clamped = Math.max(0, remainingSeconds);
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, [remainingSeconds]);

  const discounted = (price: number) => Math.round(price * 0.85 * 100) / 100;
  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const perDay = (weekly: number) => Math.round((weekly / 7) * 100) / 100;

  const weeklyNow = discounted(weeklyPrice);
  const selectedNow = weeklyNow;

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[85] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-150">
      <button type="button" className="absolute inset-0" onClick={onReject} aria-label="Close" />

      <div className="relative z-10 w-full max-w-[340px] bg-white rounded-[28px] border border-slate-100 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-blue-200/60 to-cyan-200/40 blur-3xl"></div>

        <div className="relative px-5 pt-5 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Percent size={20} />
              </div>
              <div>
                <div className="text-[16px] font-extrabold text-slate-900">Limited-time 15% OFF</div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-[11px] font-extrabold">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  {timerText} left
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onReject}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
            <div className="text-[13px] font-extrabold text-slate-900">What you get</div>
            <div className="mt-3 space-y-2">
              {['Phone number location', 'Unlock 30 days of location history', '100% No Ads'].map(item => (
                <div key={item} className="flex items-center gap-2 text-[12px] font-semibold text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shrink-0">
                    <Check size={12} />
                  </div>
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={() => {}}
              className="w-full p-4 rounded-2xl border-2 border-blue-500 bg-blue-50 transition-all text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="text-[13px] font-extrabold text-slate-900">Weekly</div>
                    <div className="text-[10px] font-extrabold text-blue-700 bg-white/70 border border-blue-200 px-2 py-0.5 rounded-full">
                      BEST DEAL
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 mt-1">
                    <span className="line-through mr-2">{formatPrice(weeklyPrice)}/week</span>
                    <span className="text-blue-700 font-extrabold">{formatPrice(weeklyNow)}/week</span>
                    <span className="text-slate-400 font-bold ml-2">({formatPrice(perDay(weeklyNow))}/day)</span>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-blue-500 bg-blue-500 flex items-center justify-center">
                  <Check size={16} className="text-white" />
                </div>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowPayment(true)}
            className="mt-4 w-full h-[54px] rounded-[18px] bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[15px] shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            <CreditCard size={18} />
            Subscribe now · Save 15% ({formatPrice(selectedNow)}/week)
          </button>
          <div className="mt-2 text-center text-[11px] font-semibold text-slate-500">
            Only {formatPrice(perDay(weeklyNow))}/day with discount
          </div>

          <button
            type="button"
            onClick={onReject}
            className="mt-3 w-full h-[52px] rounded-[18px] bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold transition-colors"
          >
            Not now
          </button>
        </div>
      </div>

      {showPayment && (
        <div className="absolute inset-0 z-[90] flex items-center justify-center p-6">
          <button type="button" className="absolute inset-0" onClick={() => setShowPayment(false)} aria-label="Close" />
          <div className="relative z-10 w-full max-w-[320px] bg-[#f0f0f0] rounded-2xl shadow-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 pt-7 pb-5 text-center">
              <div className="text-[14px] font-extrabold text-slate-900">Confirm Purchase</div>
              <div className="mt-2 text-[12px] font-semibold text-slate-600">
                Weekly plan · {formatPrice(selectedNow)}/week ({formatPrice(perDay(weeklyNow))}/day)
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setShowPayment(false)}
                  className="h-[46px] rounded-[18px] bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold active:scale-[0.98] transition-transform"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPayment(false);
                    onAccept();
                  }}
                  className="h-[46px] rounded-[18px] bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold active:scale-[0.98] transition-transform shadow-lg shadow-blue-500/25"
                >
                  Pay {formatPrice(selectedNow)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubscriptionDiscountDialog;

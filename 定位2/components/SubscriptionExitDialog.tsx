import React from 'react';
import { ArrowLeft, MapPin, X } from 'lucide-react';

interface SubscriptionExitDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onLeave: () => void;
  onGoToTrack?: () => void;
}

const SubscriptionExitDialog: React.FC<SubscriptionExitDialogProps> = ({
  isOpen,
  onClose,
  onLeave,
  onGoToTrack
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-[80] flex flex-col justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-150">
      <button type="button" className="absolute inset-0" onClick={onClose} aria-label="Close" />

      <div className="relative z-10 rounded-t-[28px] bg-white px-5 pt-4 pb-6 shadow-2xl border-t border-slate-100">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-3 text-center">
          <div className="text-[18px] font-extrabold text-slate-900">Try Map Tracker instead</div>
          <div className="text-[12px] font-semibold text-slate-500 mt-1">
            Use GPS tracking to see friends&apos; precise location — no phone lookup needed.
          </div>
        </div>

        <div className="mt-5 rounded-3xl border border-slate-200 overflow-hidden bg-slate-50">
          <div className="h-[120px] relative">
            <img
              src="/asset/地图1%201.png"
              alt="Map"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent"></div>
            <div className="absolute left-5 bottom-4 flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-emerald-600">
                <MapPin size={20} />
              </div>
              <div className="text-left">
                <div className="text-[13px] font-extrabold text-slate-900">Real-time GPS</div>
                <div className="text-[11px] font-semibold text-slate-500 mt-0.5">Accurate location on the map</div>
              </div>
            </div>
            <div className="absolute right-5 top-5 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 border-[3px] border-white shadow-lg flex items-center justify-center text-white font-extrabold text-[14px]">
              A
            </div>
            <div className="absolute right-16 top-14 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 border-[3px] border-white shadow-lg flex items-center justify-center text-white font-extrabold text-[12px]">
              B
            </div>
          </div>
          <div className="px-5 py-4">
            <div className="text-[12px] font-semibold text-slate-600">
              Connect with friends to view their location updates in Map Tracker.
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onGoToTrack?.();
            onClose();
          }}
          className="mt-5 w-full h-[54px] rounded-[18px] bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[15px] shadow-xl shadow-blue-500/25 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
        >
          <MapPin size={18} />
          Open Map Tracker
        </button>

        <button
          type="button"
          onClick={onLeave}
          className="mt-3 w-full h-[52px] rounded-[18px] bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold transition-colors"
        >
          Not now
        </button>
      </div>
    </div>
  );
};

export default SubscriptionExitDialog;

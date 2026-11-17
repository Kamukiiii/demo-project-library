import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface InviteReceiverFlowViewProps {
  onBack: () => void;
}

const InviteReceiverFlowView: React.FC<InviteReceiverFlowViewProps> = ({ onBack }) => {
  return (
    <div className="h-full flex flex-col bg-white font-sans relative">
      <div className="absolute top-0 left-0 right-0 h-[220px] bg-gradient-to-b from-[#fdf4ff] to-white pointer-events-none"></div>

      <div className="px-5 pt-6 pb-2 flex items-center gap-3 relative z-10">
        <button
          onClick={onBack}
          className="w-10 h-10 -ml-2 bg-transparent hover:bg-white/50 rounded-full flex items-center justify-center text-slate-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <div className="text-[20px] font-extrabold text-slate-900 leading-tight">Receiver Flow</div>
          <div className="text-[12px] font-medium text-slate-600 mt-0.5">Link → Store → App → Auto Fill → Connected</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-10 relative z-10">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
            <div className="text-[12px] font-extrabold text-slate-700">Link Sharing Journey</div>
          </div>
          <div className="p-4 overflow-x-auto">
            <svg viewBox="0 0 980 1260" className="min-w-[900px] w-full h-auto">
              <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
                  <path d="M0,0 L8,3 L0,6 Z" fill="#475569" />
                </marker>
              </defs>

              <rect x="20" y="20" width="940" height="1180" rx="14" fill="#ffffff" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="20" y="20" width="940" height="60" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <text x="490" y="58" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0F172A">
                Link Share Flow
              </text>

              <line x1="300" y1="80" x2="300" y2="1200" stroke="#CBD5E1" strokeWidth="2" />
              <text x="160" y="118" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
                Sender
              </text>
              <text x="640" y="118" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
                Receiver
              </text>

              <rect x="80" y="210" width="160" height="70" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="160" y="253" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
                Share Link
              </text>

              <line x1="240" y1="245" x2="380" y2="245" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />

              <rect x="420" y="210" width="220" height="70" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="530" y="253" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
                Open Shared Link
              </text>

              <line x1="530" y1="280" x2="530" y2="335" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />

              <rect x="420" y="345" width="220" height="70" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="530" y="388" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
                Go to Store
              </text>

              <line x1="530" y1="415" x2="530" y2="470" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />

              <polygon
                points="530,470 600,520 530,570 460,520"
                fill="#FFF7ED"
                stroke="#64748B"
                strokeWidth="2"
              />
              <text x="530" y="515" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F172A">
                App Installed?
              </text>

              <text x="455" y="545" textAnchor="end" fontSize="12" fontWeight="700" fill="#334155">
                Yes
              </text>
              <text x="605" y="545" textAnchor="start" fontSize="12" fontWeight="700" fill="#334155">
                No
              </text>

              <path d="M460 520 H380 V640" fill="none" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
              <rect x="300" y="640" width="220" height="70" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="410" y="683" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
                Open App
              </text>

              <path d="M600 520 H680 V640" fill="none" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
              <rect x="640" y="640" width="220" height="70" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="750" y="683" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
                Install App
              </text>

              <line x1="750" y1="710" x2="750" y2="770" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
              <rect x="640" y="780" width="220" height="70" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="750" y="823" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
                Open App
              </text>

              <path d="M410 710 V850 H530" fill="none" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
              <path d="M750 850 H640 V850 H580" fill="none" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />

              <rect x="420" y="885" width="220" height="78" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="530" y="923" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
                Open Connect Page
              </text>
              <text x="530" y="944" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">
                (Enter Friend's Code)
              </text>

              <line x1="530" y1="963" x2="530" y2="1015" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
              <rect x="420" y="1025" width="220" height="70" rx="12" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
              <text x="530" y="1068" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">
                Auto Fill Code
              </text>

              <line x1="530" y1="1095" x2="530" y2="1145" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
              <rect x="420" y="1155" width="220" height="70" rx="12" fill="#ECFDF5" stroke="#16A34A" strokeWidth="2" />
              <text x="530" y="1198" textAnchor="middle" fontSize="13" fontWeight="800" fill="#166534">
                Connected
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteReceiverFlowView;


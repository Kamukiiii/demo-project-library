import React, { useEffect, useMemo, useState } from 'react';

interface DashboardTrackTutorialProps {
  isOpen: boolean;
  targetId: string;
  onSkip: () => void;
  onPrimary: () => void;
}

type Rect = { left: number; top: number; width: number; height: number };

const DashboardTrackTutorial: React.FC<DashboardTrackTutorialProps> = ({ isOpen, targetId, onSkip, onPrimary }) => {
  const [rect, setRect] = useState<Rect | null>(null);

  const readRect = () => {
    const el = document.getElementById(targetId);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return null;
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  };

  useEffect(() => {
    if (!isOpen) return;
    let raf = 0;
    const update = () => {
      setRect(readRect());
    };
    const tick = () => {
      update();
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [isOpen, targetId]);

  const hole = useMemo(() => {
    if (!rect) return null;
    const padding = 8;
    return {
      x: Math.max(0, rect.left - padding),
      y: Math.max(0, rect.top - padding),
      w: rect.width + padding * 2,
      h: rect.height + padding * 2,
      r: 18
    };
  }, [rect]);

  const tooltipStyle = useMemo(() => {
    if (!hole) return { left: '16px', top: 'auto', bottom: '24px' } as React.CSSProperties;
    const vw = window.innerWidth || 360;
    const vh = window.innerHeight || 800;
    const cardW = Math.min(320, vw - 24);
    const left = Math.min(Math.max(12, hole.x + hole.w / 2 - cardW / 2), vw - cardW - 12);
    const belowTop = hole.y + hole.h + 14;
    const top = belowTop + 140 < vh ? belowTop : Math.max(12, hole.y - 14 - 140);
    return { left, top, width: cardW } as React.CSSProperties;
  }, [hole]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99998]">
      <div className="absolute inset-0">
        <svg className="w-full h-full" width="100%" height="100%">
          <defs>
            <mask id="dashboard-track-mask">
              <rect x="0" y="0" width="100%" height="100%" fill="white" />
              {hole && (
                <rect x={hole.x} y={hole.y} width={hole.w} height={hole.h} rx={hole.r} fill="black" />
              )}
            </mask>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="rgba(15, 23, 42, 0.55)" mask="url(#dashboard-track-mask)" />
          {hole && (
            <rect x={hole.x} y={hole.y} width={hole.w} height={hole.h} rx={hole.r} fill="transparent" stroke="rgba(167, 139, 250, 0.95)" strokeWidth="2.5" />
          )}
        </svg>
      </div>

      <button type="button" className="absolute inset-0" onClick={onSkip} />

      {rect && (
        <button
          type="button"
          onClick={onPrimary}
          className="absolute"
          style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height, borderRadius: 9999 }}
        />
      )}

      <div className="absolute" style={tooltipStyle}>
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl p-5">
          <div className="text-[15px] font-extrabold text-slate-900">Track on the map</div>
          <div className="text-[13px] font-semibold text-slate-600 mt-2 leading-relaxed">
            Tap this button to open the live map and start tracking.
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onSkip}
              className="h-[46px] rounded-2xl bg-white border border-slate-300 text-slate-800 font-extrabold text-[13px] active:scale-[0.98] transition-transform"
            >
              Not now
            </button>
            <button
              type="button"
              onClick={onPrimary}
              className="h-[46px] rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white font-extrabold text-[13px] shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-transform"
            >
              Open Map
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardTrackTutorial;


import React, { useEffect, useState } from 'react';
import { ArrowLeft, Pause, Play, RotateCcw, Route as RouteIcon } from 'lucide-react';

interface RouteViewProps {
  onBack: () => void;
  isSample?: boolean;
  date?: string | null;
  personName?: string;
}

const sampleStops = [
  { time: '08:05', place: 'Example stop · Home' },
  { time: '09:15', place: 'Example stop · Station' },
  { time: '12:35', place: 'Example stop · Park' },
  { time: '17:20', place: 'Example stop · Home' },
];

const routePoints = [[80, 340], [165, 255], [240, 170], [300, 105]];
const markerPosition = (progress: number) => {
  const position = Math.min(progress / 100 * (routePoints.length - 1), routePoints.length - 1);
  const index = Math.min(Math.floor(position), routePoints.length - 2);
  const fraction = position - index;
  return {
    x: routePoints[index][0] + (routePoints[index + 1][0] - routePoints[index][0]) * fraction,
    y: routePoints[index][1] + (routePoints[index + 1][1] - routePoints[index][1]) * fraction,
  };
};

const RouteView: React.FC<RouteViewProps> = ({ onBack, isSample = false, date, personName = 'Friend' }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!isPlaying || !isSample) return;
    const timer = window.setInterval(() => setProgress(value => Math.min(100, value + 1)), 100);
    return () => window.clearInterval(timer);
  }, [isPlaying, isSample]);
  useEffect(() => { if (progress >= 100) setIsPlaying(false); }, [progress]);
  const marker = markerPosition(progress);
  const activeStopIndex = Math.min(sampleStops.length - 1, Math.floor((progress + 1) / (100 / (sampleStops.length - 1))));
  const activeStop = sampleStops[activeStopIndex];
  const activePoint = routePoints[activeStopIndex];
  const dateLabel = date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : 'Selected day';

  return <div className="route-view circle-theme h-full flex flex-col">
    <div className="route-view-map">
      <div className="route-view-map-art" aria-hidden="true"><span /><span /><span /><span /></div>
      <header className="route-view-header">
        <button type="button" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button>
        <h1>Route playback</h1>
        <button type="button" onClick={() => { setIsPlaying(false); setProgress(0); }} disabled={!isSample} aria-label="Restart route"><RotateCcw size={19} /></button>
      </header>
      {isSample && <svg className="route-view-line" viewBox="0 0 360 460" preserveAspectRatio="none" aria-hidden="true">
        <path className="route-view-line-halo" d="M80 340 C125 300 132 280 165 255 S210 210 240 170 S280 132 300 105" />
        <path className="route-view-line-path" d="M80 340 C125 300 132 280 165 255 S210 210 240 170 S280 132 300 105" />
      </svg>}
      {isSample && <>
        <span className="route-view-moving-marker" style={{ left: `${marker.x / 360 * 100}%`, top: `${marker.y / 460 * 100}%` }} aria-hidden="true" />
        {routePoints.map(([x, y], index) => <button type="button" key={index} className="route-view-map-stop" style={{ left: `${x / 360 * 100}%`, top: `${y / 460 * 100}%` }} onClick={() => { setIsPlaying(false); setProgress(index / (sampleStops.length - 1) * 100); }} aria-label={`Show stop ${index + 1}: ${sampleStops[index].place}`} />)}
        <div className={`route-view-active-stop ${activeStopIndex >= 2 ? 'is-below' : ''}`} style={{ left: `${Math.min(72, Math.max(28, activePoint[0] / 360 * 100))}%`, top: `${activePoint[1] / 460 * 100}%` }} aria-live="polite">
          <span>STOP {activeStopIndex + 1} OF {sampleStops.length} · {activeStop.time}</span>
          <strong>{activeStop.place}</strong>
        </div>
      </>}
      <span className="route-view-map-caption">Illustrative map preview</span>
    </div>

    <section className="route-view-sheet" aria-label={`${personName}'s route`}>
      <span className="route-view-handle" />
      <div className="route-view-sheet-head"><div><span>{dateLabel}</span><h2>{personName}'s route</h2></div>{isSample && <small>Example data</small>}</div>
      {isSample ? <>
        <p className="route-view-sheet-hint">Tap a point on the map or play the route to see each stop.</p>
        <div className="route-view-player"><div className="route-view-player-times"><span>08:05</span><span>17:20</span></div><div className="route-view-player-controls"><input type="range" min="0" max="100" value={progress} onChange={event => { setProgress(Number(event.target.value)); setIsPlaying(false); }} aria-label="Route preview progress" /><button type="button" aria-label={isPlaying ? 'Pause route' : 'Play route'} onClick={() => { if (progress >= 100) setProgress(0); setIsPlaying(!isPlaying); }}>{isPlaying ? <Pause size={19} /> : <Play size={19} />}</button></div></div>
      </> : <div className="route-view-empty"><RouteIcon size={28} /><h3>No route to play yet</h3><p>This day needs at least two saved location updates. Choose another date in History.</p><button type="button" onClick={onBack}>Back to history</button></div>}
    </section>
  </div>;
};

export default RouteView;

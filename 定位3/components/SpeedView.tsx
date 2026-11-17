import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Gauge, MapPin, Navigation, Pause, Play, RotateCcw, Satellite } from 'lucide-react';

interface SpeedViewProps {
  onBack: () => void;
}

type SpeedStatus = 'idle' | 'finding' | 'tracking' | 'error';

const distanceMeters = (a: GeolocationCoordinates, b: GeolocationCoordinates) => {
  const toRadians = (degrees: number) => degrees * Math.PI / 180;
  const lat = toRadians(b.latitude - a.latitude);
  const lon = toRadians(b.longitude - a.longitude);
  const arc = Math.sin(lat / 2) ** 2 + Math.cos(toRadians(a.latitude)) * Math.cos(toRadians(b.latitude)) * Math.sin(lon / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(arc), Math.sqrt(1 - arc));
};

const SpeedView: React.FC<SpeedViewProps> = ({ onBack }) => {
  const watchId = useRef<number | null>(null);
  const previousPosition = useRef<GeolocationPosition | null>(null);
  const startedAt = useRef<number | null>(null);
  const [status, setStatus] = useState<SpeedStatus>('idle');
  const [speed, setSpeed] = useState<number | null>(null);
  const [topSpeed, setTopSpeed] = useState(0);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState('');

  const stop = () => {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    watchId.current = null;
    previousPosition.current = null;
    startedAt.current = null;
    setStatus('idle');
  };

  useEffect(() => {
    if (status !== 'tracking' || startedAt.current === null) return;
    const timer = window.setInterval(() => setElapsed(Math.floor((Date.now() - startedAt.current!) / 1000)), 1000);
    return () => window.clearInterval(timer);
  }, [status]);

  useEffect(() => () => {
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
  }, []);

  const start = () => {
    if (!navigator.geolocation) {
      setError('This device does not support location access.');
      setStatus('error');
      return;
    }
    setError('');
    setSpeed(null);
    setTopSpeed(0);
    setAccuracy(null);
    setElapsed(0);
    setStatus('finding');
    previousPosition.current = null;
    watchId.current = navigator.geolocation.watchPosition(position => {
      const { coords } = position;
      setAccuracy(Math.round(coords.accuracy));
      if (startedAt.current === null) startedAt.current = Date.now();
      const previous = previousPosition.current;
      let metersPerSecond = coords.speed;
      if ((metersPerSecond === null || metersPerSecond < 0) && previous) {
        const seconds = (position.timestamp - previous.timestamp) / 1000;
        if (seconds >= 2) {
          const meters = distanceMeters(previous.coords, coords);
          // Ignore GPS drift that falls within both location readings' uncertainty.
          metersPerSecond = meters <= Math.max(previous.coords.accuracy, coords.accuracy) ? 0 : meters / seconds;
        }
      }
      if (metersPerSecond !== null && metersPerSecond >= 0) {
        const kmh = Math.min(metersPerSecond * 3.6, 500);
        setSpeed(kmh);
        setTopSpeed(current => Math.max(current, kmh));
      }
      previousPosition.current = position;
      setStatus('tracking');
    }, geoError => {
      if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
      setError(geoError.code === 1 ? 'Allow location access to measure your speed.' : geoError.code === 3 ? 'Location timed out. Move to an open area and try again.' : 'Your location is unavailable right now. Try again outdoors.');
      setStatus('error');
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 });
  };

  const reset = () => {
    stop();
    setSpeed(null);
    setTopSpeed(0);
    setAccuracy(null);
    setElapsed(0);
    setError('');
  };

  const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
  const seconds = (elapsed % 60).toString().padStart(2, '0');
  const dialProgress = speed === null ? 0 : Math.min(speed / 120, 1);

  return <div className="speed-view circle-theme h-full flex flex-col">
    <header className="speed-header">
      <button type="button" className="speed-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button>
      <h1>Speed</h1>
      <span className="speed-header-spacer" aria-hidden="true" />
    </header>
    <div className="speed-scroll">
      <div className="speed-gauge-card">
        <div className="speed-gauge" style={{ '--speed-progress': `${dialProgress * 100}%` } as React.CSSProperties}>
          <div className="speed-gauge-inner">
            <span className="speed-gauge-label">CURRENT SPEED</span>
            <strong>{speed === null ? '—' : Math.round(speed)}</strong>
            <span className="speed-gauge-unit">km/h</span>
          </div>
        </div>
        <div className="speed-state"><span className={`speed-state-dot ${status === 'tracking' ? 'is-live' : ''}`} />{status === 'finding' ? 'Finding your location…' : status === 'tracking' ? speed === null ? 'Getting a speed reading…' : 'Measuring live' : status === 'error' ? 'Location unavailable' : 'Ready when you are'}</div>
        {error && <p className="speed-error" role="alert">{error}</p>}
      </div>
      <div className="speed-metrics">
        <div><Navigation size={19} /><span>TOP SPEED</span><strong>{topSpeed ? Math.round(topSpeed) : '—'} <small>km/h</small></strong></div>
        <div><Gauge size={19} /><span>TIME</span><strong>{minutes}:{seconds}</strong></div>
        <div><Satellite size={19} /><span>GPS ACCURACY</span><strong>{accuracy === null ? '—' : `±${accuracy}`} <small>{accuracy === null ? '' : 'm'}</small></strong></div>
      </div>
      <div className="speed-note"><MapPin size={18} /><p>Speed is estimated from GPS and may vary with signal quality. Your route is not saved here.</p></div>
      <div className="speed-actions">
        {status === 'finding' || status === 'tracking' ? <button type="button" className="speed-main-action" onClick={stop}><Pause size={19} fill="currentColor" /> Stop measuring</button> : <button type="button" className="speed-main-action" onClick={start}><Play size={18} fill="currentColor" /> Start measuring</button>}
        {(elapsed > 0 || speed !== null || status === 'error') && <button type="button" className="speed-reset" onClick={reset}><RotateCcw size={17} /> Reset</button>}
      </div>
    </div>
  </div>;
};

export default SpeedView;

import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, MapPin, Search } from 'lucide-react';
import type { TrackerData } from './MapView';
import { createFriendPlaceAlert, getFriendPlaceAlerts, updateFriendPlaceAlert } from './GeoFenceView';
import { inferPlacePreset, PLACE_PRESETS, type PlacePresetId } from './placePresets';

interface FriendPlaceAlertViewProps {
  tracker: TrackerData;
  friends: TrackerData[];
  onBack: () => void;
  onSaved: () => void;
  initialAlertId?: string | null;
}

const FriendPlaceAlertView: React.FC<FriendPlaceAlertViewProps> = ({ tracker, friends, onBack, onSaved, initialAlertId }) => {
  const initialAlert = initialAlertId ? getFriendPlaceAlerts(tracker.id, friends).find(alert => alert.id === initialAlertId) : undefined;
  const [name, setName] = useState(initialAlert?.name || '');
  const [selectedPreset, setSelectedPreset] = useState<PlacePresetId | null>(() => initialAlert ? initialAlert.type || inferPlacePreset(initialAlert.name) : null);
  const [address, setAddress] = useState(initialAlert?.address || '');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapPoint, setMapPoint] = useState(initialAlert?.visualPosition || { top: 50, left: 50 });
  const [selectedOnMap, setSelectedOnMap] = useState(initialAlert?.address === 'Selected on preview map');
  const [radius, setRadius] = useState(initialAlert?.radius || 200);
  const [arrivals, setArrivals] = useState(initialAlert?.arrivals ?? true);
  const [departures, setDepartures] = useState(initialAlert?.departures ?? true);
  const canSave = Boolean(name.trim() && address.trim() && (arrivals || departures));

  const choosePreset = (preset: (typeof PLACE_PRESETS)[number]) => {
    setSelectedPreset(preset.id);
    if (preset.id === 'custom') {
      if (PLACE_PRESETS.some(option => option.id !== 'custom' && option.label === name.trim())) setName('');
    } else {
      setName(preset.label);
    }
  };

  const save = () => {
    if (!canSave) return;
    const input = { name, type: selectedPreset || 'custom', address, radius, arrivals, departures, visualPosition: mapPoint };
    if (initialAlertId) {
      if (!updateFriendPlaceAlert(tracker.id, friends, initialAlertId, input)) return;
    } else {
      createFriendPlaceAlert(tracker.id, friends, input);
    }
    onSaved();
  };

  const chooseMapPoint = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const left = Math.max(10, Math.min(90, ((event.clientX - rect.left) / rect.width) * 100));
    const top = Math.max(10, Math.min(90, ((event.clientY - rect.top) / rect.height) * 100));
    setMapPoint({ top, left });
    setAddress('Selected on preview map');
    setSelectedOnMap(true);
  };

  const chooseSearchAddress = (value: string) => {
    setAddress(value.trim());
    setSelectedOnMap(false);
    setMapPoint({ top: 50, left: 50 });
    setSearchOpen(false);
  };

  if (searchOpen) return <div className="friend-alert-search circle-theme h-full flex flex-col">
    <header className="friend-alert-header">
      <button type="button" onClick={() => setSearchOpen(false)} aria-label="Back to place alert"><ArrowLeft size={21} /></button>
      <h1>Search address</h1>
      <span />
    </header>
    <div className="friend-alert-search-body">
      <label htmlFor="friend-alert-search-input">Place or address</label>
      <div className="friend-alert-search-field"><Search size={18} /><input id="friend-alert-search-input" autoFocus value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Search for an address" /></div>
      {searchQuery.trim() ? <button type="button" className="friend-alert-search-result" onClick={() => chooseSearchAddress(searchQuery)}><MapPin size={18} /><span><strong>Use this address</strong><small>{searchQuery.trim()}</small></span><ChevronRight size={17} /></button> : <p className="friend-alert-search-hint">Enter an address, then select it to use as the alert center in this demo.</p>}
      <p className="friend-alert-search-note">Address text is a demo preview; this screen does not verify map coordinates.</p>
    </div>
  </div>;

  return <div className="friend-alert circle-theme h-full flex flex-col">
    <header className="friend-alert-header">
      <button type="button" onClick={onBack} aria-label="Back to friend details"><ArrowLeft size={21} /></button>
      <h1>{initialAlertId ? 'Edit place alert' : 'Place alert'}</h1>
      <span />
    </header>

    <div className="friend-alert-body">
      <div className="friend-alert-presets" role="group" aria-label="Place type">
        <span className="friend-alert-label">Place type</span>
        <div className="friend-alert-presets-grid">
          {PLACE_PRESETS.map(preset => <button
            key={preset.id}
            type="button"
            className={`friend-alert-preset friend-alert-preset-${preset.id}${selectedPreset === preset.id ? ' is-selected' : ''}`}
            aria-pressed={selectedPreset === preset.id}
            onClick={() => choosePreset(preset)}
          >
            <span className="friend-alert-preset-icon"><preset.Icon size={17} strokeWidth={2.4} /></span>
            <span>{preset.label}</span>
          </button>)}
        </div>
      </div>

      <label className="friend-alert-label" htmlFor="friend-alert-name">Place name</label>
      <input id="friend-alert-name" className="friend-alert-input" value={name} onChange={event => { setName(event.target.value); if (selectedPreset && selectedPreset !== 'custom' && event.target.value !== PLACE_PRESETS.find(preset => preset.id === selectedPreset)?.label) setSelectedPreset('custom'); }} maxLength={40} placeholder="Name this place" />

      <span className="friend-alert-label">Place address</span>
      <button type="button" className={`friend-alert-address ${address ? 'has-value' : ''}`} onClick={() => { setSearchQuery(selectedOnMap ? '' : address); setSearchOpen(true); }} aria-label="Search place address"><MapPin size={17} /><span>{address || 'Search for a place or address'}</span><ChevronRight size={17} /></button>

      <div className="friend-alert-map" role="button" tabIndex={0} aria-label="Choose alert center on preview map" onClick={chooseMapPoint} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setMapPoint({ top: 50, left: 50 }); setAddress('Selected on preview map'); setSelectedOnMap(true); } }}>
        <div className="friend-alert-map-road friend-alert-map-road-one" />
        <div className="friend-alert-map-road friend-alert-map-road-two" />
        <span className="friend-alert-radius" style={{ top: `${mapPoint.top}%`, left: `${mapPoint.left}%`, width: `${120 + (radius - 100) * 0.16}px`, height: `${120 + (radius - 100) * 0.16}px` }} />
        <span className="friend-alert-pin" style={{ top: `${mapPoint.top}%`, left: `${mapPoint.left}%` }}><MapPin size={21} /></span>
      </div>
      <p className="friend-alert-map-hint">{selectedOnMap ? 'Center selected on preview map' : 'Tap the map to choose an alert center'}</p>

      <label className="friend-alert-label" htmlFor="friend-alert-radius">Alert area · {radius} m</label>
      <input id="friend-alert-radius" className="friend-alert-range" type="range" min="100" max="500" step="50" value={radius} onChange={event => setRadius(Number(event.target.value))} />
      <div className="friend-alert-range-labels"><span>100 m</span><span>500 m</span></div>

      <div className="friend-alert-moments" aria-label="Alert moments">
        <label><input type="checkbox" checked={arrivals} onChange={event => setArrivals(event.target.checked)} /> Arrives</label>
        <label><input type="checkbox" checked={departures} onChange={event => setDepartures(event.target.checked)} /> Leaves</label>
      </div>
    </div>

    <footer className="friend-alert-footer">
      <button type="button" onClick={save} disabled={!canSave}>{initialAlertId ? 'Save changes' : 'Save place alert'}</button>
    </footer>
  </div>;
};

export default FriendPlaceAlertView;

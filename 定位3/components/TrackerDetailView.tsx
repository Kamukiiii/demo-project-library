import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Battery, ChevronRight, Clock3, Inbox, MapPin, MoreVertical, Pencil, Trash2 } from 'lucide-react';
import type { TrackerData } from './MapView';
import { deleteFriendPlaceAlert, getFriendPlaceAlerts } from './GeoFenceView';
import { PLACE_PRESETS } from './placePresets';

interface TrackerDetailViewProps {
  tracker: TrackerData;
  friends: TrackerData[];
  onBack: () => void;
  onViewHistory: () => void;
  onCreatePlaceAlert: () => void;
  onEditPlaceAlert: (alertId: string) => void;
  onOpenZoneInbox: () => void;
}

const TrackerDetailView: React.FC<TrackerDetailViewProps> = ({ tracker, friends, onBack, onViewHistory, onCreatePlaceAlert, onEditPlaceAlert, onOpenZoneInbox }) => {
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [openAlertMenuId, setOpenAlertMenuId] = useState<string | null>(null);
  const alertMenuRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!openAlertMenuId) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!alertMenuRef.current?.contains(event.target as Node)) setOpenAlertMenuId(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenAlertMenuId(null);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [openAlertMenuId]);
  const isSharing = tracker.permissions?.location !== false;
  const place = isSharing ? tracker.address || 'Location not available yet' : 'Location sharing paused';
  const updated = tracker.lastUpdate || 'Update time unavailable';
  const updateLabel = updated.toLowerCase() === 'just now' ? 'Just now' : updated;
  const placeAlerts = getFriendPlaceAlerts(tracker.id, friends);
  const pendingDelete = placeAlerts.find(alert => alert.id === deleteConfirmId);

  return <div className="person-detail circle-theme h-full flex flex-col">
    <div className="person-detail-map">
      <div className="person-detail-map-art" aria-hidden="true"><span /><span /><span /><span /></div>
      <header className="person-detail-header">
        <button type="button" className="person-detail-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button>
        <h1>Friend details</h1>
        <button type="button" className="person-detail-inbox-button" onClick={onOpenZoneInbox} aria-label={`Place activity for ${tracker.name}`}><Inbox size={19} /></button>
      </header>
      <div className="person-detail-map-center">
        <span className={`person-detail-pin ${isSharing ? '' : 'is-paused'}`}>{tracker.initial || tracker.name.charAt(0)}</span>
        <button type="button" className="person-detail-map-callout" onClick={onViewHistory} aria-label={`View ${tracker.name}'s location history`}>
          <span className="person-detail-map-callout-copy"><strong>{place}</strong><small>{isSharing ? <><Clock3 size={12} /> {updateLabel}{typeof tracker.battery === 'number' && <> · <Battery size={12} /> {tracker.battery}%</>}</> : 'Location unavailable'}</small></span>
          <span className="person-detail-map-callout-link">History <ChevronRight size={15} /></span>
        </button>
      </div>
      <span className="person-detail-map-label">Illustrative map preview</span>
    </div>

    <section className="person-detail-sheet" aria-label={`${tracker.name}'s location details`}>
      <span className="person-detail-handle" />
      <div className="person-detail-identity">
        <span className="person-detail-avatar">{tracker.initial || tracker.name.charAt(0)}</span>
        <div><h2>{tracker.name}</h2></div>
        <span className={`person-detail-status ${!isSharing ? 'is-paused' : ''}`}><i />{isSharing ? 'Sharing' : 'Paused'}</span>
      </div>

      <div className="person-detail-places">
        {placeAlerts.length ? <div className="person-detail-places-list">
          {placeAlerts.map(alert => {
            const preset = PLACE_PRESETS.find(item => item.id === alert.type) || PLACE_PRESETS[4];
            return <article className={`person-detail-place ${openAlertMenuId === alert.id ? 'is-menu-open' : ''}`} key={alert.id}>
            <span className={`person-detail-place-icon person-detail-place-icon-${preset.id}`} aria-label={`${preset.label} place`}><preset.Icon size={18} strokeWidth={2.4} /></span>
            <div className="person-detail-place-copy">
              <strong>{alert.name}</strong>
              <p>{alert.address} · {alert.radius} m</p>
              <small>{alert.isMuted ? 'Alerts paused' : [alert.arrivals && 'Arrival', alert.departures && 'Departure'].filter(Boolean).join(' & ') || 'No alerts set'}</small>
            </div>
            <div className="person-detail-place-menu" ref={openAlertMenuId === alert.id ? alertMenuRef : undefined}>
              <button type="button" className="person-detail-place-menu-trigger" onClick={() => setOpenAlertMenuId(openAlertMenuId === alert.id ? null : alert.id)} aria-label={`More actions for ${alert.name}`} aria-haspopup="menu" aria-expanded={openAlertMenuId === alert.id}><MoreVertical size={18} /></button>
              {openAlertMenuId === alert.id && <div className="person-detail-place-menu-panel" role="menu">
                <button type="button" role="menuitem" onClick={() => { setOpenAlertMenuId(null); onEditPlaceAlert(alert.id); }}><Pencil size={14} /> Edit</button>
                <button type="button" role="menuitem" onClick={() => { setOpenAlertMenuId(null); setDeleteConfirmId(alert.id); }}><Trash2 size={14} /> Delete</button>
              </div>}
            </div>
          </article>})}
        </div> : <div className="person-detail-places-empty"><span><MapPin size={20} /></span><strong>No place alerts yet</strong><p>Create an alert for a place {tracker.name} visits.</p></div>}
      </div>
    </section>

    <div className="person-detail-bottom">
      <button type="button" className="person-detail-create-alert" onClick={onCreatePlaceAlert}><MapPin size={18} /> Create place alert</button>
    </div>
    {pendingDelete && <div className="person-detail-confirm-backdrop">
      <div className="person-detail-confirm" role="dialog" aria-modal="true" aria-labelledby="person-detail-delete-title">
        <h2 id="person-detail-delete-title">Delete {pendingDelete.name}?</h2>
        <p>This removes the place alert for {tracker.name}.</p>
        <div><button type="button" onClick={() => setDeleteConfirmId(null)}>Cancel</button><button type="button" onClick={() => { deleteFriendPlaceAlert(tracker.id, friends, pendingDelete.id); setDeleteConfirmId(null); }}>Delete</button></div>
      </div>
    </div>}
  </div>;
};

export default TrackerDetailView;

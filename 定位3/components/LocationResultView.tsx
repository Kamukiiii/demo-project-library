import React from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, CircleHelp, Globe2, MapPin, Navigation, RadioTower, Share2, Smartphone, Target } from 'lucide-react';

interface LocationResultViewProps {
  dialingCountry?: string;
  onBack: () => void;
  onShare: () => void;
  onGoToMap: () => void;
  onHelp: () => void;
}

const LocationResultView: React.FC<LocationResultViewProps> = ({ dialingCountry, onBack, onShare, onGoToMap, onHelp }) => (
  <div className="lookup-result-view circle-theme h-full flex flex-col">
    <div className="lookup-result-hero" aria-label="Illustrative map preview">
      <span className="lookup-result-block lookup-result-block-one" aria-hidden="true" />
      <span className="lookup-result-block lookup-result-block-two" aria-hidden="true" />
      <span className="lookup-result-road lookup-result-road-one" aria-hidden="true" />
      <span className="lookup-result-road lookup-result-road-two" aria-hidden="true" />
      <span className="lookup-result-road lookup-result-road-three" aria-hidden="true" />
      <header className="lookup-result-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>Lookup result</h1><span /></header>
      <div className="lookup-result-pin" aria-hidden="true"><Smartphone size={23} /></div>
      <span className="lookup-result-map-label">Map illustration · no live position</span>
    </div>

    <div className="lookup-result-sheet">
      <span className="lookup-result-handle" aria-hidden="true" />
      <div className="lookup-result-content no-scrollbar">
        <div className="lookup-result-facts" aria-label="Lookup details">
          <div><span><RadioTower size={17} /> Carrier</span><strong>Not checked</strong></div>
          <div><span><Globe2 size={17} /> Dialing country</span><strong>{dialingCountry || 'Unknown'}</strong></div>
          <div><span><MapPin size={17} /> Region</span><strong>Not available</strong></div>
          <div><span><Target size={17} /> Accuracy</span><strong>Not available</strong></div>
        </div>

        <button type="button" className="lookup-result-map-action" onClick={onGoToMap}>
          <span className="lookup-result-map-action-icon"><Navigation size={20} /></span>
          <span><strong>Open Family map</strong><small>View friends sharing with you</small></span>
          <ChevronRight size={18} aria-hidden="true" />
        </button>

        <div className="lookup-result-invite">
          <span className="lookup-result-invite-icon" aria-hidden="true"><MapPin size={20} /></span>
          <div><strong>Want to see a live location?</strong><p>Invite this person to connect. Their position appears only after they accept and share it.</p></div>
        </div>
      </div>

      <div className="lookup-result-bottom">
        <button type="button" className="lookup-result-share" onClick={onShare}><Share2 size={18} /> Share invitation <ArrowRight size={17} /></button>
        <button type="button" className="lookup-result-help" onClick={onHelp}><CircleHelp size={16} /> How sharing works</button>
      </div>
    </div>
  </div>
);

export default LocationResultView;

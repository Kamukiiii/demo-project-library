import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

interface HeroProps {
  onTrack: () => void;
}

const Hero: React.FC<HeroProps> = ({ onTrack }) => (
  <div className="circle-map-wrap">
    <button id="dashboard-track-now" type="button" onClick={onTrack} className="circle-map-card" aria-label="Open family map">
      <span className="circle-map-art" aria-hidden="true">
        <span className="circle-road circle-road-one" />
        <span className="circle-road circle-road-two" />
        <span className="circle-road circle-road-three" />
        <span className="circle-map-pin circle-map-pin-one"><MapPin size={15} strokeWidth={2.5} /></span>
        <span className="circle-map-pin circle-map-pin-two"><MapPin size={15} strokeWidth={2.5} /></span>
      </span>
      <span className="circle-map-content">
        <span className="circle-map-title">Family map</span>
        <span className="circle-map-subtitle">See the locations shared with you</span>
        <span className="circle-map-cta">Open map <ArrowRight size={15} strokeWidth={2.4} /></span>
      </span>
    </button>
  </div>
);

export default Hero;

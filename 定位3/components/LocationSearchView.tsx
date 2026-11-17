import React from 'react';
import { ArrowLeft, BatteryCharging, Beer, Bike, Building2, BusFront, CakeSlice, CarFront, CircleDot, Coffee, Dog, Fish, Flower2, Fuel, Gem, Gift, Hammer, Hospital, Landmark, MapPin, PawPrint, Pill, Plane, ParkingCircle, Sandwich, Shirt, ShoppingBasket, Ship, Smartphone, Store, Trees, TrainFront, Utensils, UserRound, Wrench } from 'lucide-react';

interface LocationSearchViewProps {
  onBack: () => void;
  onSelectLocation: (address: string) => void;
}

type Place = { name: string; query: string; icon: React.ReactNode };

const PLACE_GROUPS: { title: string; places: Place[] }[] = [
  {
    title: 'Automotive',
    places: [
      { name: 'Parking', query: 'parking near me', icon: <ParkingCircle size={25} /> },
      { name: 'Gas station', query: 'gas station near me', icon: <Fuel size={25} /> },
      { name: 'Car repair', query: 'car repair shop near me', icon: <Wrench size={25} /> },
      { name: 'EV charging station', query: 'electric vehicle charging station near me', icon: <BatteryCharging size={25} /> }
    ]
  },
  {
    title: 'Food & drink',
    places: [
      { name: 'Restaurant', query: 'restaurant near me', icon: <Utensils size={25} /> },
      { name: 'Bakery', query: 'bakery near me', icon: <CakeSlice size={25} /> },
      { name: 'Bar', query: 'bar near me', icon: <Beer size={25} /> },
      { name: 'Cafe', query: 'cafe near me', icon: <Coffee size={25} /> },
      { name: 'Fast food restaurant', query: 'fast food restaurant near me', icon: <Sandwich size={25} /> }
    ]
  },
  {
    title: 'Entertainment & recreation',
    places: [
      { name: 'Zoo', query: 'zoo near me', icon: <PawPrint size={25} /> },
      { name: 'Park', query: 'park near me', icon: <Trees size={25} /> },
      { name: 'National park', query: 'national park near me', icon: <Trees size={25} /> },
      { name: 'Historical landmark', query: 'historical landmark near me', icon: <Landmark size={25} /> },
      { name: 'Aquarium', query: 'aquarium near me', icon: <Fish size={25} /> },
      { name: 'Community center', query: 'community center near me', icon: <Building2 size={25} /> },
      { name: 'Bowling alley', query: 'bowling alley near me', icon: <CircleDot size={25} /> }
    ]
  },
  {
    title: 'Health & wellness',
    places: [
      { name: 'Dental clinic', query: 'dental clinic near me', icon: <Hospital size={25} /> },
      { name: 'Drugstore', query: 'drugstore near me', icon: <Pill size={25} /> },
      { name: 'Hospital', query: 'hospital near me', icon: <Hospital size={25} /> },
      { name: 'Spa', query: 'spa near me', icon: <Flower2 size={25} /> },
      { name: 'Physiotherapist', query: 'physiotherapist near me', icon: <UserRound size={25} /> }
    ]
  },
  {
    title: 'Shopping',
    places: [
      { name: 'Bicycle store', query: 'bicycle store near me', icon: <Bike size={25} /> },
      { name: 'Jewelry store', query: 'jewelry store near me', icon: <Gem size={25} /> },
      { name: 'Market', query: 'market near me', icon: <Store size={25} /> },
      { name: 'Pet store', query: 'pet store near me', icon: <Dog size={25} /> },
      { name: 'Shoe store', query: 'shoe store near me', icon: <ShoppingBasket size={25} /> },
      { name: 'Supermarket', query: 'supermarket near me', icon: <ShoppingBasket size={25} /> },
      { name: 'Cell phone store', query: 'cell phone store near me', icon: <Smartphone size={25} /> },
      { name: 'Clothing store', query: 'clothing store near me', icon: <Shirt size={25} /> },
      { name: 'Gift shop', query: 'gift shop near me', icon: <Gift size={25} /> },
      { name: 'Hardware store', query: 'hardware store near me', icon: <Hammer size={25} /> }
    ]
  },
  {
    title: 'Transportation',
    places: [
      { name: 'Airport', query: 'airport near me', icon: <Plane size={25} /> },
      { name: 'Bus station', query: 'bus station near me', icon: <BusFront size={25} /> },
      { name: 'Ferry terminal', query: 'ferry terminal near me', icon: <Ship size={25} /> },
      { name: 'Taxi stand', query: 'taxi stand near me', icon: <CarFront size={25} /> },
      { name: 'Train station', query: 'train station near me', icon: <TrainFront size={25} /> }
    ]
  }
];

const LocationSearchView: React.FC<LocationSearchViewProps> = ({ onBack, onSelectLocation }) => {
  const openGoogleMaps = (place: Place) => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`;
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
    onSelectLocation(place.name);
  };

  return (
    <div className="subpage circle-theme h-full flex flex-col">
      <header className="subpage-header">
        <button type="button" onClick={onBack} className="subpage-back" aria-label="Back"><ArrowLeft size={21} /></button>
        <h1>Nearby</h1><span />
      </header>

      <div className="subpage-scroll no-scrollbar">
        <p className="subpage-context">Choose a category to search in Google Maps.</p>

        {PLACE_GROUPS.map(group => (
          <section key={group.title} className="nearby-section">
            <h2>{group.title}</h2>
            <div className="nearby-grid">
              {group.places.map(place => (
                <button key={place.name} type="button" onClick={() => openGoogleMaps(place)} className="nearby-card">
                  <span className="nearby-icon">{place.icon}</span>
                  <span className="nearby-card-footer"><strong>{place.name}</strong><span>↗</span></span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default LocationSearchView;

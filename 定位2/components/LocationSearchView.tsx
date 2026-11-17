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
    <div className="h-full flex flex-col bg-white font-sans animate-in slide-in-from-right-4 duration-300">
      <header className="px-5 pt-5 pb-4 flex items-center gap-3 border-b border-slate-100 shrink-0">
        <button type="button" onClick={onBack} className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-50 active:scale-95 transition-transform" aria-label="Back"><ArrowLeft size={23} /></button>
        <div><h1 className="text-[21px] font-extrabold text-slate-900">Nearby Places</h1><p className="text-xs text-slate-500 font-medium mt-0.5">Choose a place to navigate with Google Maps</p></div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-8">
        <div className="rounded-2xl bg-blue-50 border border-blue-100 px-4 py-3 flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0"><MapPin size={18} /></div>
          <div><div className="text-sm font-extrabold text-blue-900">Find a place nearby</div><div className="text-xs text-blue-700/70 mt-0.5">Tap any category to open directions</div></div>
        </div>

        {PLACE_GROUPS.map(group => (
          <section key={group.title} className="mb-7">
            <h2 className="text-[17px] font-extrabold text-slate-900 mb-3">{group.title}</h2>
            <div className="grid grid-cols-2 gap-3">
              {group.places.map(place => (
                <button key={place.name} type="button" onClick={() => openGoogleMaps(place)} className="min-h-[126px] rounded-2xl border border-slate-200 bg-white p-4 text-left flex flex-col justify-between hover:border-blue-300 hover:shadow-[0_8px_20px_rgba(124,58,237,0.10)] active:scale-[0.98] transition-all">
                  <span className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">{place.icon}</span>
                  <span className="flex items-end justify-between gap-2 mt-4"><span className="text-[14px] font-extrabold text-slate-800 leading-tight">{place.name}</span><span className="text-[11px] font-bold text-blue-600 shrink-0">Search</span></span>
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

import { BriefcaseBusiness, Coffee, GraduationCap, House, MapPin } from 'lucide-react';

export const PLACE_PRESETS = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'coffee', label: 'Café', Icon: Coffee },
  { id: 'work', label: 'Work', Icon: BriefcaseBusiness },
  { id: 'school', label: 'School', Icon: GraduationCap },
  { id: 'custom', label: 'Custom', Icon: MapPin },
] as const;

export type PlacePresetId = (typeof PLACE_PRESETS)[number]['id'];

export const inferPlacePreset = (name: string): PlacePresetId => {
  switch (name.trim().toLowerCase()) {
    case 'home': return 'home';
    case 'café':
    case 'cafe':
    case 'coffee': return 'coffee';
    case 'work':
    case 'office': return 'work';
    case 'school': return 'school';
    default: return 'custom';
  }
};

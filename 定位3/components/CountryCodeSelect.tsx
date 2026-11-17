import React, { useState, useMemo } from 'react';
import { X, Search } from 'lucide-react';

interface Country {
  code: string;
  name: string;
  dial_code: string;
  flag: string;
}

// Mock Data based on screenshot
const COUNTRIES: Country[] = [
  { code: 'AD', name: 'Andorra', dial_code: '+376', flag: '🇦🇩' },
  { code: 'AE', name: 'United Arab Emirates', dial_code: '+971', flag: '🇦🇪' },
  { code: 'AF', name: 'Afghanistan', dial_code: '+93', flag: '🇦🇫' },
  { code: 'AL', name: 'Albania', dial_code: '+355', flag: '🇦🇱' },
  { code: 'AM', name: 'Armenia', dial_code: '+374', flag: '🇦🇲' },
  { code: 'AO', name: 'Angola', dial_code: '+244', flag: '🇦🇴' },
  { code: 'AR', name: 'Argentina', dial_code: '+54', flag: '🇦🇷' },
  { code: 'AS', name: 'American Samoa', dial_code: '+1684', flag: '🇦🇸' },
  { code: 'AT', name: 'Austria', dial_code: '+43', flag: '🇦🇹' },
  { code: 'AU', name: 'Australia', dial_code: '+61', flag: '🇦🇺' },
  { code: 'CN', name: 'China', dial_code: '+86', flag: '🇨🇳' },
  { code: 'US', name: 'United States', dial_code: '+1', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', dial_code: '+44', flag: '🇬🇧' },
  { code: 'JP', name: 'Japan', dial_code: '+81', flag: '🇯🇵' },
];

interface CountryCodeSelectProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (country: Country) => void;
}

const CountryCodeSelect: React.FC<CountryCodeSelectProps> = ({ isOpen, onClose, onSelect }) => {
  const [search, setSearch] = useState('');

  const filteredCountries = useMemo(() => {
    return COUNTRIES.filter(c => 
      c.name.toLowerCase().includes(search.toLowerCase()) || 
      c.dial_code.includes(search)
    );
  }, [search]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 pointer-events-auto"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="bg-white w-full sm:max-w-sm sm:rounded-2xl rounded-t-2xl shadow-2xl z-10 flex flex-col max-h-[85%] pointer-events-auto animate-in slide-in-from-bottom duration-300">
        
        {/* Header */}
        <div className="p-4 flex items-center gap-3 border-b border-slate-50">
           <div className="flex-1 bg-slate-100 rounded-xl flex items-center px-3 py-2.5">
              <Search size={24} className="text-slate-400 mr-2" />
              <input 
                autoFocus
                type="text" 
                placeholder="Search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-transparent border-none outline-none text-slate-700 w-full placeholder:text-slate-400 font-medium"
              />
           </div>
           <button 
             onClick={onClose}
             className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-slate-100 transition-colors"
           >
             <X size={24} />
           </button>
        </div>

        {/* List */}
        <div className="overflow-y-auto p-2">
            {filteredCountries.map((country) => (
                <button
                    key={country.code}
                    onClick={() => {
                        onSelect(country);
                        onClose();
                    }}
                    className="w-full flex items-center justify-between p-4 hover:bg-blue-50 rounded-xl transition-colors group"
                >
                    <div className="flex items-center gap-4">
                        <span className="text-2xl">{country.flag}</span>
                        <span className="text-slate-600 font-bold text-sm group-hover:text-blue-700">
                            {country.name}({country.code})
                        </span>
                    </div>
                    <span className="font-extrabold text-slate-800 group-hover:text-blue-700">
                        {country.dial_code}
                    </span>
                </button>
            ))}
            {filteredCountries.length === 0 && (
                <div className="p-8 text-center text-slate-400 text-sm">
                    No countries found
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default CountryCodeSelect;

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Info } from 'lucide-react';
import CountryCodeSelect from './CountryCodeSelect';
import NumberSearchingView from './NumberSearchingView';
import LocationSubscriptionView from './LocationSubscriptionView';
import LocationResultView from './LocationResultView';

interface NumberLocatorViewProps {
  onBack: () => void;
  onGoToTrack?: () => void;
  onInvite?: () => void;
  onHelp?: () => void;
}
interface Country { code: string; name: string; dial_code: string; flag: string; }
type Step = 'input' | 'searching' | 'subscription' | 'result';

const NumberLocatorView: React.FC<NumberLocatorViewProps> = ({ onBack, onGoToTrack, onInvite, onHelp }) => {
  const [step, setStep] = useState<Step>('input');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fullNumber, setFullNumber] = useState('');
  const [country, setCountry] = useState<Country>({ code: 'US', name: 'United States', dial_code: '+1', flag: '🇺🇸' });
  const [countryOpen, setCountryOpen] = useState(false);
  const isValid = phoneNumber.length >= 6;
  const continueToSearch = () => { if (isValid) { setFullNumber(`${country.dial_code}${phoneNumber}`); setStep('searching'); } };

  if (step === 'searching') return <NumberSearchingView phoneNumber={fullNumber} onBack={() => setStep('input')} onComplete={() => setStep('subscription')} />;
  if (step === 'subscription') return <LocationSubscriptionView phoneNumber={fullNumber} onBack={() => setStep('input')} onContinue={() => setStep('result')} onGoToTrack={onGoToTrack} />;
  if (step === 'result') return <LocationResultView dialingCountry={country.name} onBack={() => setStep('subscription')} onShare={onInvite || onBack} onGoToMap={onGoToTrack || onBack} onHelp={onHelp || onBack} />;

  return <div className="lookup-entry circle-theme h-full flex flex-col">
    <header className="lookup-entry-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>Find a phone</h1><span /></header>
    <main className="lookup-entry-main no-scrollbar">
      <div className="lookup-entry-intro"><h2>Enter a phone number</h2><p>Choose a country code and enter the full number to continue.</p></div>
      <div className="lookup-entry-form">
        <label htmlFor="lookup-number">Phone number</label>
        <div className="lookup-entry-field"><button type="button" onClick={() => setCountryOpen(true)} aria-label={`Choose country code, currently ${country.name} ${country.dial_code}`}>{country.flag}<span>{country.dial_code}</span><ChevronDown size={16} /></button><input id="lookup-number" type="tel" inputMode="numeric" autoComplete="tel-national" value={phoneNumber} onChange={event => setPhoneNumber(event.target.value.replace(/\D/g, '').slice(0, 16))} placeholder="201 555 0123" aria-describedby="lookup-input-hint" /></div>
        <p id="lookup-input-hint" className={phoneNumber.length > 0 && !isValid ? 'is-error' : ''}>{phoneNumber.length > 0 && !isValid ? 'Enter at least 6 digits.' : 'Use the number including its area code.'}</p>
      </div>
      <div className="lookup-entry-privacy"><Info size={17} /><p>A phone number alone cannot show someone's live location. They must choose to share it with you.</p></div>
    </main>
    <footer className="lookup-entry-footer"><button type="button" disabled={!isValid} onClick={continueToSearch}>Continue <ArrowRight size={18} /></button></footer>
    <CountryCodeSelect isOpen={countryOpen} onClose={() => setCountryOpen(false)} onSelect={setCountry} />
  </div>;
};
export default NumberLocatorView;

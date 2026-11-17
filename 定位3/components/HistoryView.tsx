import React, { useState } from 'react';
import { ArrowLeft, Battery, CalendarDays, CalendarX2, ChevronLeft, ChevronRight, Clock3, Route } from 'lucide-react';

export interface HistoryEntry {
  id: string;
  timestamp: string;
  address: string;
}

interface HistoryViewProps {
  onBack: () => void;
  onRoute?: (isSample: boolean, date: string) => void;
  personName?: string;
  entries?: HistoryEntry[];
  initialDate?: Date | null;
  personBattery?: number;
  lastUpdate?: string;
}

const localDate = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const dateFromLocal = (value: string) => new Date(`${value}T12:00:00`);
const formatTime = (value: string) => new Date(value).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });

const HistoryView: React.FC<HistoryViewProps> = ({ onBack, onRoute, personName = 'Friend', entries = [], initialDate, personBattery, lastUpdate }) => {
  const [selectedDate, setSelectedDate] = useState(localDate(initialDate || new Date()));
  const isExample = entries.length === 0;
  const today = localDate(new Date());
  const sampleEntries: HistoryEntry[] = [
    { id: 'sample-1', timestamp: `${today}T08:05:00`, address: 'Example stop · Home' },
    { id: 'sample-2', timestamp: `${today}T09:15:00`, address: 'Example stop · Station' },
    { id: 'sample-3', timestamp: `${today}T12:35:00`, address: 'Example stop · Park' },
    { id: 'sample-4', timestamp: `${today}T17:20:00`, address: 'Example stop · Home' },
  ];
  const dayEntries = (isExample ? sampleEntries : entries).filter(entry => entry.timestamp.slice(0, 10) === selectedDate).sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  const selected = dateFromLocal(selectedDate);
  const canViewRoute = dayEntries.length > 1 && Boolean(onRoute);
  const moveDay = (offset: number) => {
    const day = new Date(selected);
    day.setDate(day.getDate() + offset);
    setSelectedDate(localDate(day));
  };

  return <div className="history-v2 circle-theme h-full flex flex-col">
    <header className="history-v2-header"><button type="button" className="subpage-back" onClick={onBack} aria-label="Back"><ArrowLeft size={21} /></button><h1>History</h1><span className="history-v2-header-spacer" /></header>
    <div className="history-v2-scroll no-scrollbar">
      <div className="history-v2-person"><div className="history-v2-person-main"><strong>{personName}</strong>{typeof personBattery === 'number' && <span className="history-v2-battery"><Battery size={13} /> {personBattery}%</span>}</div><span className="history-v2-updated"><Clock3 size={13} /> {lastUpdate ? `Last update · ${lastUpdate}` : 'Location history'}</span></div>
      <div className="history-v2-datebar"><div><span>Selected day</span><h2>{selected.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h2><small>{selected.getFullYear()}</small></div><div className="history-v2-date-actions"><button type="button" onClick={() => moveDay(-1)} aria-label="Previous day"><ChevronLeft size={19} /></button><button type="button" onClick={() => moveDay(1)} disabled={selectedDate >= today} aria-label="Next day"><ChevronRight size={19} /></button><label className="history-v2-calendar" aria-label="Choose a history date"><CalendarDays size={18} /><input type="date" value={selectedDate} max={today} onChange={event => setSelectedDate(event.target.value)} aria-label="History date" /></label></div></div>
      <div className="history-v2-list-heading"><span>{dayEntries.length ? `${dayEntries.length} ${dayEntries.length === 1 ? 'place' : 'places'}` : 'No places'}</span>{isExample && <small>Preview data</small>}</div>
      {dayEntries.length ? <div className="history-v2-timeline">{dayEntries.map(entry => <article key={entry.id} className="history-v2-stop"><span className="history-v2-stop-node" aria-hidden="true" /><div><time dateTime={entry.timestamp}>{formatTime(entry.timestamp)}</time><strong>{entry.address}</strong></div></article>)}</div> : <div className="history-v2-empty"><span><CalendarX2 size={39} /></span><h3>No history for this date</h3><p>Try another day to see {personName}'s shared places.</p>{isExample && <button type="button" onClick={() => setSelectedDate(today)}>Back to example day</button>}</div>}
    </div>
    <footer className="history-v2-footer"><button type="button" disabled={!canViewRoute} onClick={() => onRoute?.(isExample, selectedDate)}><Route size={17} /> View route</button></footer>
  </div>;
};

export default HistoryView;

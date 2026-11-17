import React, { useState, useMemo } from 'react';
import { ArrowLeft, Calendar, Navigation, Route, ChevronLeft, ChevronRight, Clock, X } from 'lucide-react';

interface HistoryViewProps {
  onBack: () => void;
  onRoute?: () => void;
  initialDate?: Date | null;
}

// Mock Data with full timestamps for sorting/filtering
const MOCK_HISTORY_DATA = [
  { id: 10, timestamp: '2026-03-04T17:40:00', endTime: '17:40', startTime: '15:26', address: '50-1 Yaxing Road, Jinan District, Fuzhou, Fujian, China, 350009', color: 'from-cyan-400 to-sky-400' },
  { id: 9, timestamp: '2026-03-04T15:25:00', endTime: '15:25', startTime: '15:16', address: '3HX9+VWH, Al Wakra South West, Qatar', color: 'from-blue-400 to-cyan-400' },
  { id: 8, timestamp: '2026-03-04T15:15:00', endTime: '15:15', startTime: '14:36', address: '50-1 Yaxing Road, Jinan District, Fuzhou, Fujian, China, 350009', color: 'from-indigo-400 to-blue-400' },
  
  { id: 7, timestamp: '2026-03-03T18:30:00', endTime: '18:30', startTime: '16:00', address: '1600 Pennsylvania Avenue, Washington, DC', color: 'from-blue-400 to-cyan-400' },
  { id: 6, timestamp: '2026-03-03T14:20:00', endTime: '14:20', startTime: '13:00', address: '221B Baker Street, London, UK', color: 'from-emerald-400 to-teal-400' },
  
  { id: 5, timestamp: '2026-03-02T12:00:00', endTime: '12:00', startTime: '10:00', address: 'Eiffel Tower, Champ de Mars, 5 Av. Anatole France, Paris', color: 'from-orange-400 to-amber-400' },
  
  // Added data for 2026-01-26 to match TrackerDetailView example
  { id: 4, timestamp: '2026-01-26T22:19:00', endTime: '22:19', startTime: '20:45', address: '50-1 Yaxing Road, Jinan District, Fuzhou, Fujian, China, 350009', color: 'from-blue-400 to-cyan-400' },
  { id: 3, timestamp: '2026-01-26T18:00:00', endTime: '18:00', startTime: '16:30', address: 'Fuzhou Changle International Airport, Fuzhou', color: 'from-blue-400 to-indigo-400' },
];

// --- Mini Calendar Component ---
const MiniCalendar: React.FC<{ 
    currentDate: Date; 
    datesWithData: Set<string>;
    onSelectDate: (date: Date) => void;
    onClose: () => void;
}> = ({ currentDate, datesWithData, onSelectDate, onClose }) => {
    const [viewDate, setViewDate] = useState(currentDate);

    const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    
    const days = [];
    const totalDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);

    // Empty slots for days before start of month
    for (let i = 0; i < startDay; i++) {
        days.push(<div key={`empty-${i}`} className="w-8 h-8"></div>);
    }

    // Days of the month
    for (let i = 1; i <= totalDays; i++) {
        const date = new Date(year, month, i);
        const dateStr = date.toISOString().split('T')[0];
        const isSelected = date.toDateString() === currentDate.toDateString();
        // Simulation "Today" is 2026-03-04
        const todayRef = new Date('2026-03-04');
        const isToday = dateStr === '2026-03-04';
        const isFuture = date > todayRef;
        const hasData = datesWithData.has(dateStr);

        days.push(
            <button
                key={i}
                disabled={isFuture}
                onClick={() => onSelectDate(date)}
                className={`w-8 h-8 rounded-full flex flex-col items-center justify-center text-sm font-medium transition-all relative
                    ${isSelected 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                        : isFuture
                            ? 'text-slate-200 cursor-not-allowed'
                            : hasData 
                                ? 'text-slate-800 font-bold hover:bg-blue-50' 
                                : 'text-slate-400 hover:bg-slate-50'}
                    ${isToday && !isSelected ? 'border border-blue-200 text-blue-600' : ''}
                `}
            >
                {i}
                {/* Data Indicator Dot */}
                {hasData && !isSelected && !isFuture && (
                    <span className="absolute bottom-1 w-1 h-1 bg-blue-500 rounded-full"></span>
                )}
                {hasData && isSelected && (
                    <span className="absolute bottom-1 w-1 h-1 bg-white/70 rounded-full"></span>
                )}
            </button>
        );
    }

    const nextMonth = () => setViewDate(new Date(year, month + 1, 1));
    const prevMonth = () => setViewDate(new Date(year, month - 1, 1));

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div className="absolute top-10 right-0 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 w-[300px] animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <button onClick={prevMonth} className="p-1 hover:bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 transition-colors">
                    <ChevronLeft size={20} />
                </button>
                <span className="font-bold text-slate-800">{monthNames[month]} {year}</span>
                <button onClick={nextMonth} className="p-1 hover:bg-slate-50 rounded-full text-slate-400 hover:text-blue-600 transition-colors">
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Days Header */}
            <div className="grid grid-cols-7 gap-1 mb-2 text-center">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                    <span key={d} className="text-xs font-bold text-slate-400 uppercase">{d}</span>
                ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1 place-items-center">
                {days}
            </div>
        </div>
    );
};


const HistoryView: React.FC<HistoryViewProps> = ({ onBack, onRoute, initialDate }) => {
  // Initialize with passed initialDate or default to today (simulated as 2026-03-04 based on context)
  const [selectedDate, setSelectedDate] = useState(initialDate || new Date('2026-03-04'));
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  // Helper to format date for display
  const formatDate = (date: Date) => {
    return date.toISOString().split('T')[0]; // YYYY-MM-DD
  };

  // Calculate dates with data
  const datesWithData = useMemo(() => {
    const dates = new Set<string>();
    MOCK_HISTORY_DATA.forEach(item => {
        dates.add(item.timestamp.split('T')[0]);
    });
    return dates;
  }, []);

  // Filter and Sort Data
  const filteredItems = useMemo(() => {
    const targetDateStr = formatDate(selectedDate);
    
    return MOCK_HISTORY_DATA.filter(item => {
      return item.timestamp.startsWith(targetDateStr);
    }).sort((a, b) => {
      // Sort descending (newest first)
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });
  }, [selectedDate]);

  // Generate Date Strip Dates (Window of 5 days)
  const stripDates = useMemo(() => {
      const dates = [];
      const today = new Date('2026-03-04');
      
      // Calculate start date to center selected date, but clamp to max today
      let startOffset = -2; // Default: show 2 days before
      
      // If selected is today, show last 5 days
      const diffToToday = Math.ceil((today.getTime() - selectedDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffToToday < 2) {
          startOffset = -(4 - diffToToday); // Shift window left
      }

      for (let i = startOffset; i < startOffset + 5; i++) {
          const d = new Date(selectedDate);
          d.setDate(selectedDate.getDate() + i);
          if (d <= today) {
              dates.push(d);
          }
      }
      return dates;
  }, [selectedDate]);

  return (
    <div className="h-full flex flex-col bg-slate-50 font-sans" onClick={() => isDatePickerOpen && setIsDatePickerOpen(false)}>
      {/* Navbar */}
      <div className="bg-white px-5 py-4 flex items-center justify-between sticky top-0 z-20 border-b border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 w-full relative justify-center">
            <button 
                onClick={onBack}
                className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-50 active:scale-95 transition-transform absolute left-0"
            >
                <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-extrabold text-slate-800">History</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
         {/* Device Info Header */}
         <div className="px-6 py-4 bg-white border-b border-slate-100 relative z-10">
             <div className="flex justify-between items-start mb-4">
                 <div>
                     <div className="flex items-center gap-2 mb-1">
                         <h2 className="text-xl font-extrabold text-slate-800">SM-G960U1</h2>
                         <div className="flex items-center gap-1 text-[#1e88e5] font-bold text-xs bg-blue-50 px-2 py-0.5 rounded-full">
                             <div className="w-3 h-1.5 border border-blue-400 rounded-[1px] relative">
                                 <div className="absolute top-0 bottom-0 left-0 w-[80%] bg-blue-500"></div>
                             </div>
                             81%
                         </div>
                     </div>
                     <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
                        <Clock size={12} />
                        Last update: {formatDate(new Date('2026-03-04'))} 16:02
                     </p>
                 </div>
             </div>

             {/* New Date Selector Design */}
             <div className="mt-2">
                {/* Month Header & Picker Toggle */}
                <div className="flex justify-between items-center mb-3 px-1 relative">
                    <h3 className="text-lg font-bold text-slate-800">
                        {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </h3>
                    <button 
                        onClick={(e) => { e.stopPropagation(); setIsDatePickerOpen(!isDatePickerOpen); }}
                        className={`p-2 rounded-full transition-colors relative ${isDatePickerOpen ? 'bg-blue-100 text-blue-600' : 'bg-slate-50 text-slate-600 hover:bg-blue-50 hover:text-blue-600'}`}
                    >
                        <Calendar size={20} />
                    </button>
                    
                    {/* Absolute Popup Positioned here */}
                    {isDatePickerOpen && (
                        <div onClick={(e) => e.stopPropagation()}>
                            <MiniCalendar 
                                currentDate={selectedDate} 
                                datesWithData={datesWithData}
                                onSelectDate={(date) => {
                                    setSelectedDate(date);
                                    setIsDatePickerOpen(false);
                                }}
                                onClose={() => setIsDatePickerOpen(false)}
                            />
                        </div>
                    )}
                </div>

                {/* Horizontal Date Strip */}
                <div className="flex justify-between items-center gap-2 mt-4">
                    {stripDates.map((date) => {
                        const dateStr = formatDate(date);
                        const isSelected = dateStr === formatDate(selectedDate);
                        const hasData = datesWithData.has(dateStr);
                        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
                        const dayNum = date.getDate();

                        return (
                            <button
                                key={dateStr}
                                onClick={() => setSelectedDate(date)}
                                className={`flex flex-col items-center justify-center w-[18%] h-[68px] rounded-2xl transition-all active:scale-95 relative overflow-hidden
                                    ${isSelected 
                                        ? 'bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200 ring-2 ring-blue-100 ring-offset-1' 
                                        : 'bg-white text-slate-500 hover:bg-slate-50 shadow-sm border border-slate-100'}
                                `}
                            >
                                <span className={`text-[10px] font-bold uppercase mb-0.5 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                                    {dayName}
                                </span>
                                <span className={`text-lg font-extrabold ${isSelected ? 'text-white' : 'text-slate-700'}`}>
                                    {dayNum}
                                </span>
                                
                                {/* Data Indicator Dot */}
                                {hasData && (
                                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${isSelected ? 'bg-white shadow-sm' : 'bg-blue-500 shadow-blue-200'}`}></div>
                                )}
                            </button>
                        );
                    })}
                </div>
             </div>
         </div>

         {/* List Content */}
         <div className="flex-1 overflow-y-auto px-6 pb-24 bg-slate-50">
             {filteredItems.length > 0 ? (
                 <div className="space-y-4 pt-6">
                     {filteredItems.map((item, index) => (
                         <div key={item.id} className="flex gap-4 group animate-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${index * 50}ms` }}>
                             {/* Numbered Circle */}
                             <div className="flex flex-col items-center">
                                 <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md bg-gradient-to-br ${item.color} group-hover:scale-110 transition-transform`}>
                                     {filteredItems.length - index}
                                 </div>
                                 {/* Connector Line (except for last item) */}
                                 {index !== filteredItems.length - 1 && (
                                     <div className="w-0.5 flex-1 bg-slate-200 my-1 rounded-full group-hover:bg-blue-100 transition-colors"></div>
                                 )}
                             </div>

                             {/* Content Card */}
                             <div className="flex-1 bg-white p-4 rounded-2xl border border-slate-100 mb-2 relative hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all cursor-pointer">
                                 <div className="absolute top-4 right-4 text-slate-300 group-hover:text-blue-400 transition-colors">
                                     <Navigation size={20} className="fill-current rotate-45" />
                                 </div>
                                 <div className="flex items-center gap-2 mb-1.5">
                                    <span className="bg-slate-50 px-2 py-0.5 rounded-md text-[10px] font-bold text-slate-500 border border-slate-100">
                                        {item.startTime} - {item.endTime}
                                    </span>
                                 </div>
                                 <p className="text-slate-700 text-sm font-bold leading-snug pr-8 line-clamp-2">
                                     {item.address}
                                 </p>
                             </div>
                         </div>
                     ))}
                     
                     {/* End of list indicator */}
                     <div className="text-center py-6">
                        <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">End of History</p>
                     </div>
                 </div>
             ) : (
                 <div className="h-full flex flex-col items-center justify-center text-slate-400 pb-20">
                     <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100">
                        <Clock size={32} className="opacity-50" />
                     </div>
                     <p className="font-bold text-sm">No history for this date</p>
                     <p className="text-xs opacity-70 mt-1">Try selecting another day</p>
                 </div>
             )}
         </div>

         {/* Bottom Action Bar (Fixed) */}
         <div className="absolute bottom-6 left-6 right-6 flex bg-white/90 backdrop-blur rounded-full p-1.5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] z-30">
             <button 
                onClick={onRoute}
                className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-3.5 rounded-full font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-lg shadow-blue-200"
            >
                 <Route size={20} className="stroke-[2.5]" />
                 View Route
             </button>
         </div>
      </div>
    </div>
  );
};

export default HistoryView;

import React, { useState } from 'react';
import { 
  format, startOfMonth, addDays, isSameMonth, addMonths, subMonths, startOfWeek 
} from 'date-fns';
import { Waves, X, Calendar as CalIcon, Anchor, ShieldCheck } from 'lucide-react';

const CoastalCalendar = ({ eventData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);

  const renderDays = () => {
    const startDate = startOfWeek(startOfMonth(currentMonth));
    const calendarDays = [];
    let day = startDate;

    for (let i = 0; i < 42; i++) {
      const formattedDate = format(day, 'yyyy-MM-dd');
      const dayData = eventData[formattedDate];

      calendarDays.push(
        <div 
          key={formattedDate} 
          onClick={() => dayData && setSelectedEvent({ date: formattedDate, ...dayData })}
          className="relative h-9 w-full flex items-center justify-center cursor-pointer group"
        >
          {/* THE RED TRANSPARENT HIGHLIGHT */}
          {dayData && (
            <div className="absolute inset-1 bg-red-500/15 rounded-full border border-red-500/20 shadow-sm transition-all group-hover:bg-red-500/25"></div>
          )}
          
          {/* BLACK DATE TEXT */}
          <span className={`relative text-[11px] font-black z-10 ${
            !isSameMonth(day, currentMonth) ? 'text-slate-300' : 'text-black'
          }`}>
            {format(day, 'd')}
          </span>
        </div>
      );
      day = addDays(day, 1);
    }
    
    return (
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(7, 1fr)',
        width: '100%' 
      }}>
        {calendarDays}
      </div>
    );
  };

  return (
    <div className="relative font-sans antialiased">
      {/* Floating Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-white/95 backdrop-blur-md border border-slate-200 rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-all cursor-pointer z-50"
      >
        {isOpen ? <X size={20} className="text-slate-500" /> : <CalIcon size={20} className="text-red-500" />}
      </button>

      {/* Widget Window */}
      {isOpen && (
        <div className="absolute bottom-18 left-0 w-72 bg-white/98 shadow-2xl rounded-[28px] p-4 border border-slate-100 animate-in slide-in-from-bottom-4 duration-300 overflow-hidden">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-4 px-1">
            <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="text-slate-400 font-bold p-1 hover:text-black">&lt;</button>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-800">
              {format(currentMonth, 'MMMM yyyy')}
            </h3>
            <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="text-slate-400 font-bold p-1 hover:text-black">&gt;</button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 text-center mb-1 text-[9px] font-black text-slate-400 uppercase tracking-tighter">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <div key={d}>{d}</div>)}
          </div>

          {renderDays()}

          {/* Event Details Overlay */}
          {selectedEvent && (
            <div className="absolute inset-0 z-[60] bg-white rounded-[28px] p-6 text-slate-900 animate-in fade-in zoom-in-95 duration-200 flex flex-col">
              <button onClick={() => setSelectedEvent(null)} className="absolute top-5 right-5 text-slate-400 hover:text-red-500 transition-colors"><X size={20}/></button>
              
              <div className="flex-grow mt-2">
                <div className="flex items-center gap-1.5 mb-2">
                   <ShieldCheck size={12} className="text-red-500" />
                   <span className="text-[9px] text-red-600 font-black uppercase tracking-widest">{selectedEvent.traditionScore}% Authentic</span>
                </div>
                <h4 className="text-xl font-black leading-tight text-slate-900 mb-6">{selectedEvent.festival}</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-red-50/50 rounded-2xl border border-red-100/50">
                    <Waves size={16} className="text-red-500" />
                    <div>
                      <p className="text-[8px] text-red-400 font-black uppercase tracking-tighter">Tide Cycles</p>
                      <p className="text-xs font-bold text-slate-700">High: {selectedEvent.tides.high} | Low: {selectedEvent.tides.low}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                    <Anchor size={16} className="text-slate-400" />
                    <div>
                      <p className="text-[8px] text-slate-400 font-black uppercase tracking-tighter">Activity</p>
                      <p className="text-xs font-bold text-slate-700">{selectedEvent.activity}</p>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full bg-slate-900 text-white font-black py-3 rounded-2xl text-[10px] tracking-[0.2em] uppercase hover:bg-red-600 transition-all shadow-lg mt-4">
                Reserve Experience
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CoastalCalendar;
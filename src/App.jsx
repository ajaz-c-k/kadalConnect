import React from 'react';
import CoastalCalendar from './components/CoastalCalendar';
import { coastalData } from './data/coastalEvents';
import beachBG from './assets/beach.png'; 

function App() {
  return (
    /* This main div covers the whole screen */
    <div 
      className="h-screen w-screen bg-cover bg-center bg-no-repeat fixed inset-0 overflow-hidden" 
      style={{ backgroundImage: `url(${beachBG})` }}
    >
      {/* Soft overlay */}
      <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px]"></div>

      {/* This is the WIDGET - Pinned to bottom left */}
      <div className="fixed bottom-6 left-6 z-50">
        <CoastalCalendar eventData={coastalData} />
      </div>

      {/* Placeholder for the rest of your app */}
      <div className="relative z-10 p-12">
        <h1 className="text-white text-4xl font-bold tracking-tighter">KadalConnect</h1>
      </div>
    </div>
  );
}

export default App;
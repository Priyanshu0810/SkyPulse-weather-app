import React from 'react';
import { Navigation } from 'lucide-react';
import SearchBar from './SearchBar';
import SkyPulseLogo from './SkyPulseLogo';

export default function Header({
  searchQuery,
  setSearchQuery,
  searchResults,
  setSearchResults,
  isSearching,
  onSelectLocation,
  onUseCurrentLocation,
  tempUnit,
  setTempUnit
}) {
  return (
    <header className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-[#ebedf2]/90 backdrop-blur-md border border-slate-400/40 shadow-md p-4 rounded-3xl">
      {/* Brand Logo */}
      <div className="flex items-center gap-3 w-full lg:w-auto">
        <SkyPulseLogo className="w-11 h-11" ariaLabel="SkyPulse weather app icon" />
        <div>
          <h1 className="text-xl font-black tracking-tight text-slate-950 flex items-center gap-2">
            SkyPulse{' '}
            <span className="text-xs px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold border border-sky-300">
              Live
            </span>
          </h1>
          <p className="text-xs text-slate-600 font-medium">Accurate Real-Time Global Forecast</p>
        </div>
      </div>

      {/* Search Bar */}
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={searchResults}
        setSearchResults={setSearchResults}
        isSearching={isSearching}
        onSelectLocation={onSelectLocation}
      />

      {/* Quick Actions & Unit Toggles */}
      <div className="flex items-center gap-2 w-full lg:w-auto justify-end">
        <button
          type="button"
          onClick={onUseCurrentLocation}
          title="Detect GPS location"
          aria-label="Use current location via GPS"
          className="flex items-center gap-1.5 px-3 py-2 bg-[#dce0e8] hover:bg-[#cfd4e1] text-xs font-bold text-slate-900 rounded-xl border border-slate-400/50 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 shadow-xs"
        >
          <Navigation className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
          <span>GPS</span>
        </button>

        {/* Unit Switcher */}
        <div
          role="group"
          aria-label="Temperature unit selector"
          className="flex bg-[#dce0e8] p-1 rounded-xl border border-slate-400/50 text-xs font-semibold shadow-xs"
        >
          <button
            type="button"
            onClick={() => setTempUnit('celsius')}
            aria-pressed={tempUnit === 'celsius'}
            aria-label="Set temperature unit to Celsius"
            className={`px-3 py-1.5 rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              tempUnit === 'celsius' ? 'bg-sky-700 text-white font-bold shadow-xs' : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            °C
          </button>
          <button
            type="button"
            onClick={() => setTempUnit('fahrenheit')}
            aria-pressed={tempUnit === 'fahrenheit'}
            aria-label="Set temperature unit to Fahrenheit"
            className={`px-3 py-1.5 rounded-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              tempUnit === 'fahrenheit' ? 'bg-sky-700 text-white font-bold shadow-xs' : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            °F
          </button>
        </div>
      </div>
    </header>
  );
}

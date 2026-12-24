import React, { useState, useEffect, useRef } from 'react';
import { Search, RefreshCw, X } from 'lucide-react';

export default function SearchBar({
  searchQuery,
  setSearchQuery,
  searchResults,
  setSearchResults,
  isSearching,
  onSelectLocation
}) {
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Reset highlight index when results change
  useEffect(() => {
    setHighlightedIndex(-1);
  }, [searchResults]);

  // Keyboard navigation for search input and dropdown list
  const handleKeyDown = (e) => {
    if (searchResults.length === 0) {
      if (e.key === 'Escape' && searchQuery) {
        setSearchQuery('');
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev < searchResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : searchResults.length - 1));
    } else if (e.key === 'Enter') {
      if (highlightedIndex >= 0 && highlightedIndex < searchResults.length) {
        e.preventDefault();
        const selected = searchResults[highlightedIndex];
        onSelectLocation({
          name: selected.name,
          country: selected.country || '',
          latitude: selected.latitude,
          longitude: selected.longitude
        });
        setSearchQuery('');
        setSearchResults([]);
        setHighlightedIndex(-1);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setSearchResults([]);
      setHighlightedIndex(-1);
    }
  };

  return (
    <div className="relative w-full lg:w-96" onKeyDown={handleKeyDown}>
      <div className="flex items-center bg-[#dce0e8] border border-slate-400/50 rounded-2xl px-3.5 py-2.5 shadow-inner focus-within:border-sky-600 transition focus-within:ring-2 focus-within:ring-sky-600/25 focus-within:bg-[#f3f5f8]">
        <Search className="w-4 h-4 text-slate-500 mr-2 shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search any global city..."
          aria-label="Search city or location"
          role="combobox"
          aria-expanded={searchResults.length > 0}
          aria-autocomplete="list"
          aria-controls="search-results-list"
          aria-activedescendant={
            highlightedIndex >= 0 ? `search-result-${highlightedIndex}` : undefined
          }
          className="bg-transparent border-none outline-none text-sm w-full text-slate-950 font-medium placeholder-slate-500"
        />
        {isSearching && (
          <RefreshCw className="w-4 h-4 text-sky-700 animate-spin mr-1" aria-hidden="true" />
        )}
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSearchResults([]);
              inputRef.current?.focus();
            }}
            className="p-1 hover:text-slate-950 text-slate-500 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 transition"
            title="Clear search"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Dropdown Results */}
      {searchResults.length > 0 && (
        <ul
          id="search-results-list"
          ref={dropdownRef}
          role="listbox"
          aria-label="Search suggestions"
          className="absolute top-12 left-0 right-0 bg-[#ebedf2] border border-slate-300 rounded-2xl shadow-2xl z-50 overflow-hidden divide-y divide-slate-300/70 list-none p-0 m-0"
        >
          {searchResults.map((item, index) => {
            const isHighlighted = index === highlightedIndex;
            return (
              <li
                key={item.id ?? `${item.name}_${item.latitude}_${item.longitude}_${index}`}
                id={`search-result-${index}`}
                role="option"
                aria-selected={isHighlighted}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectLocation({
                      name: item.name,
                      country: item.country || '',
                      latitude: item.latitude,
                      longitude: item.longitude
                    });
                    setSearchQuery('');
                    setSearchResults([]);
                    setHighlightedIndex(-1);
                  }}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between text-sm transition focus-visible:outline-none focus-visible:bg-[#d8dce6] ${
                    isHighlighted ? 'bg-[#d8dce6]' : 'hover:bg-[#dfe3ec]'
                  }`}
                >
                  <div>
                    <span className="font-bold text-slate-950">{item.name}</span>
                    {item.admin1 && <span className="text-xs text-slate-600 ml-1">({item.admin1})</span>}
                  </div>
                  <span className="text-xs text-slate-800 font-semibold px-2 py-0.5 rounded bg-[#dce0e8] border border-slate-300">
                    {item.country || 'World'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

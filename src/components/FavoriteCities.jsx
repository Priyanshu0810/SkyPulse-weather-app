import React, { memo } from 'react';
import { MapPin } from 'lucide-react';

function FavoriteCities({
  favorites,
  currentLocation,
  onSelectFavorite,
  getLocationId
}) {
  const currentId = getLocationId(currentLocation);

  return (
    <div
      role="region"
      aria-label="Bookmarked cities"
      className="flex items-center gap-2 overflow-x-auto pb-1 text-xs"
    >
      <span className="text-slate-950 font-black uppercase tracking-wider whitespace-nowrap mr-1.5 text-xs drop-shadow-xs">
        BOOKMARKED:
      </span>
      {favorites.map((fav) => {
        const favId = getLocationId(fav);
        const isSelected = favId === currentId;
        return (
          <button
            key={favId || fav.name}
            type="button"
            onClick={() => onSelectFavorite(fav)}
            aria-pressed={isSelected}
            aria-label={`View weather for ${fav.name}${fav.country ? `, ${fav.country}` : ''}`}
            className={`px-3.5 py-1.5 rounded-full border transition flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              isSelected
                ? 'bg-sky-700 border-sky-700 text-white font-bold shadow-sm'
                : 'bg-[#dce0e8] hover:bg-[#cfd4e1] border-slate-400/60 text-slate-900 font-semibold shadow-xs'
            }`}
          >
            <MapPin className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-sky-700'}`} aria-hidden="true" />
            <span>{fav.name}</span>
          </button>
        );
      })}
    </div>
  );
}

export default memo(FavoriteCities);


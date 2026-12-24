import React, { memo } from 'react';
import { Heart, RefreshCw } from 'lucide-react';
import WeatherIcon from './WeatherIcon';

function WeatherHero({
  location,
  current,
  currentCondition,
  isCurrentFavorite,
  onToggleFavorite,
  windUnit,
  isRefreshing
}) {
  return (
    <section
      aria-label={`Current weather for ${location.name}`}
      className={`relative overflow-hidden rounded-3xl p-6 md:p-10 bg-gradient-to-br ${currentCondition.gradient} text-white shadow-xl shadow-slate-900/20 border border-white/20 transition-all duration-300`}
    >
      <div className="flex items-start justify-between relative z-10">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">{location.name}</h2>
            {location.country && (
              <span className="text-lg opacity-80 font-medium">({location.country})</span>
            )}
            <button
              type="button"
              onClick={onToggleFavorite}
              className="p-1.5 bg-black/20 hover:bg-black/40 rounded-full backdrop-blur transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              title={isCurrentFavorite ? `Remove ${location.name} from favorites` : `Save ${location.name} to favorites`}
              aria-label={isCurrentFavorite ? `Remove ${location.name} from bookmarks` : `Bookmark ${location.name}`}
              aria-pressed={isCurrentFavorite}
            >
              <Heart
                className={`w-4 h-4 ${isCurrentFavorite ? 'fill-rose-400 text-rose-400' : 'text-white'}`}
                aria-hidden="true"
              />
            </button>
            {isRefreshing && (
              <span className="flex items-center gap-1 text-[11px] font-semibold bg-black/30 px-2.5 py-1 rounded-full backdrop-blur text-white/90">
                <RefreshCw className="w-3 h-3 animate-spin" aria-hidden="true" />
                <span>Updating...</span>
              </span>
            )}
          </div>
          <p className="text-xs md:text-sm opacity-90 mt-1 font-medium">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        </div>
        <div className="filter drop-shadow-xl shrink-0">
          <WeatherIcon
            type={currentCondition.iconType || 'sunny'}
            className="w-20 h-20 md:w-24 md:h-24"
            ariaLabel={currentCondition.text}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-baseline gap-4 relative z-10">
        <span className="text-7xl md:text-8xl font-black tracking-tighter">
          {Math.round(current.temperature_2m)}°
        </span>
        <div>
          <h3 className="text-2xl font-bold">{currentCondition.text}</h3>
          <p className="text-sm opacity-90">
            Feels like {Math.round(current.apparent_temperature)}° • Wind {Math.round(current.wind_speed_10m)} {windUnit}
          </p>
        </div>
      </div>

      {/* Decorative Subtle Grid Lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-50"
      />
    </section>
  );
}

export default memo(WeatherHero);


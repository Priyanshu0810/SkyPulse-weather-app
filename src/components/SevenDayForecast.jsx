import React, { memo } from 'react';
import WeatherIcon from './WeatherIcon';

function SevenDayForecast({
  daily,
  parseWeatherCondition,
  onSelectDay
}) {
  return (
    <section aria-label="7-Day Extended Outlook" className="bg-[#ebedf2]/90 backdrop-blur-md border border-slate-400/40 rounded-3xl p-6 shadow-md">
      <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 mb-4">
        7-Day Extended Outlook
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {daily?.time?.map((dateStr, idx) => {
          const dateObj = new Date(dateStr + 'T00:00:00');
          const dayName = idx === 0 ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'short' });
          const fullDayName = idx === 0 ? 'Today' : dateObj.toLocaleDateString('en-US', { weekday: 'long' });
          const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          const maxTemp = daily.temperature_2m_max[idx];
          const minTemp = daily.temperature_2m_min[idx];
          const code = daily.weather_code[idx];
          const cond = parseWeatherCondition(code, 1);
          const rainProb = daily.precipitation_probability_max ? daily.precipitation_probability_max[idx] : 0;

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => onSelectDay(idx)}
              aria-label={`View detailed insights for ${fullDayName}, ${formattedDate}: ${cond.text}, High ${Math.round(maxTemp)}°, Low ${Math.round(minTemp)}°`}
              className="cursor-pointer flex items-center justify-between bg-[#dce0e8] hover:bg-[#d0d5e1] p-4 rounded-2xl border border-slate-400/50 transition group text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 shadow-xs"
            >
              <div className="w-24">
                <p className="text-sm font-black text-slate-950 group-hover:text-sky-800 transition">{dayName}</p>
                <p className="text-xs text-slate-600 font-medium">{formattedDate}</p>
              </div>

              <div className="flex items-center gap-2.5">
                <WeatherIcon
                  type={cond.iconType || 'sunny'}
                  className="w-8 h-8 drop-shadow-xs"
                  ariaLabel={cond.text}
                />
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800">{cond.text}</p>
                  {rainProb > 20 && (
                    <p className="text-[10px] text-sky-800 font-bold">{rainProb}% rain</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <span className="font-black text-slate-950">{Math.round(maxTemp)}°</span>
                <span className="font-bold text-slate-600">{Math.round(minTemp)}°</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default memo(SevenDayForecast);


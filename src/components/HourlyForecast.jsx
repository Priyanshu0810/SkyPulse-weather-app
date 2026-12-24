import React, { memo } from 'react';
import { Droplets } from 'lucide-react';
import WeatherIcon from './WeatherIcon';

function HourlyForecast({
  hourly,
  parseWeatherCondition
}) {
  return (
    <section
      aria-label="24-Hour Forecast Timeline"
      className="bg-[#ebedf2]/90 backdrop-blur-md border border-slate-400/40 rounded-3xl p-6 shadow-md"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <span>24-Hour Timeline</span>
        </h3>
        <span className="text-xs text-slate-600 font-semibold" aria-hidden="true">
          Scroll horizontally →
        </span>
      </div>

      <div
        role="region"
        aria-label="Hourly timeline forecast"
        tabIndex={0}
        className="flex gap-3.5 overflow-x-auto pb-2 scrollbar-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-2xl"
      >
        {hourly?.time?.slice(0, 24).map((timeStr, idx) => {
          const hourDate = new Date(timeStr);
          const label = idx === 0 ? 'Now' : hourDate.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
          const temp = hourly.temperature_2m[idx];
          const code = hourly.weather_code[idx];
          const isDay = hourly.is_day[idx];
          const hCond = parseWeatherCondition(code, isDay);
          const rainProb = hourly.precipitation_probability ? hourly.precipitation_probability[idx] : 0;

          return (
            <div
              key={timeStr}
              aria-label={`${label}: ${hCond.text}, ${Math.round(temp)} degrees${rainProb > 20 ? `, ${rainProb}% precipitation chance` : ''}`}
              className="flex flex-col items-center justify-between min-w-[76px] bg-[#dce0e8] border border-slate-400/50 p-3 rounded-2xl shrink-0 transition hover:bg-[#d0d5e1] shadow-xs"
            >
              <span className="text-xs text-slate-700 font-bold">{label}</span>
              <div className="my-2 flex items-center justify-center">
                <WeatherIcon
                  type={hCond.iconType || 'sunny'}
                  className="w-8 h-8 drop-shadow-xs"
                  ariaLabel={hCond.text}
                />
              </div>
              <span className="text-sm font-black text-slate-950">{Math.round(temp)}°</span>
              {rainProb > 20 && (
                <span className="text-[10px] font-bold text-sky-800 flex items-center gap-0.5 mt-1">
                  <Droplets className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>{rainProb}%</span>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default memo(HourlyForecast);


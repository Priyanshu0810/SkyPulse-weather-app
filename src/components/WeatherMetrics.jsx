import React, { memo } from 'react';
import { ShieldAlert, Compass, Droplets } from 'lucide-react';
import WeatherIcon from './WeatherIcon';

function WeatherMetrics({
  current,
  daily,
  aqiRaw,
  pm25Raw,
  aqiInfo,
  windUnit
}) {
  return (
    <section aria-label="Detailed Weather and Air Quality Metrics" className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {/* Air Quality (AQI) */}
      <div className="bg-[#ebedf2]/90 backdrop-blur-md border border-slate-400/40 p-5 rounded-3xl flex flex-col justify-between shadow-md">
        <div className="flex items-center justify-between text-slate-800">
          <span className="text-xs font-black uppercase tracking-wider">Air Quality</span>
          <ShieldAlert className="w-4 h-4 text-emerald-700" aria-hidden="true" />
        </div>
        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-950">{aqiRaw !== null ? aqiRaw : 'N/A'}</span>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full text-white ${aqiInfo.color}`}>
              {aqiInfo.category}
            </span>
          </div>
          <p className="text-xs text-slate-700 font-medium mt-2 line-clamp-2">{aqiInfo.advice}</p>
        </div>
        <div className="text-[10px] text-slate-600 font-mono font-semibold">
          PM2.5: {pm25Raw !== null ? `${pm25Raw} µg/m³` : 'N/A'}
        </div>
      </div>

      {/* Wind & Direction */}
      <div className="bg-[#ebedf2]/90 backdrop-blur-md border border-slate-400/40 p-5 rounded-3xl flex flex-col justify-between shadow-md">
        <div className="flex items-center justify-between text-slate-800">
          <span className="text-xs font-black uppercase tracking-wider">Wind</span>
          <WeatherIcon type="wind" className="w-5 h-5" ariaLabel="Wind" />
        </div>
        <div className="my-3">
          <span className="text-3xl font-black text-slate-950">
            {current.wind_speed_10m !== undefined && current.wind_speed_10m !== null ? Math.round(current.wind_speed_10m) : 'N/A'}
          </span>
          {current.wind_speed_10m !== undefined && current.wind_speed_10m !== null && (
            <span className="text-xs text-slate-700 ml-1 font-bold">{windUnit}</span>
          )}
          <p className="text-xs text-slate-700 font-medium mt-1 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
            <span>Angle: {current.wind_direction_10m !== undefined && current.wind_direction_10m !== null ? `${current.wind_direction_10m}°` : 'N/A'}</span>
          </p>
        </div>
        <div className="text-[10px] text-slate-600 font-mono font-semibold">
          Gusts: {current.wind_gusts_10m !== undefined && current.wind_gusts_10m !== null ? `${Math.round(current.wind_gusts_10m)} ${windUnit}` : 'N/A'}
        </div>
      </div>

      {/* Humidity & Pressure */}
      <div className="bg-[#ebedf2]/90 backdrop-blur-md border border-slate-400/40 p-5 rounded-3xl flex flex-col justify-between shadow-md">
        <div className="flex items-center justify-between text-slate-800">
          <span className="text-xs font-black uppercase tracking-wider">Humidity</span>
          <Droplets className="w-4 h-4 text-blue-700" aria-hidden="true" />
        </div>
        <div className="my-3">
          <span className="text-3xl font-black text-slate-950">
            {current.relative_humidity_2m !== undefined && current.relative_humidity_2m !== null ? `${current.relative_humidity_2m}%` : 'N/A'}
          </span>
          <p className="text-xs text-slate-700 font-medium mt-1">
            Pressure: {current.surface_pressure !== undefined && current.surface_pressure !== null ? `${Math.round(current.surface_pressure)} hPa` : 'N/A'}
          </p>
        </div>
        <div className="text-[10px] text-slate-600 font-mono font-semibold">
          Precipitation: {current.precipitation !== undefined && current.precipitation !== null ? `${current.precipitation} mm` : 'N/A'}
        </div>
      </div>

      {/* UV Index & Sun Cycle */}
      <div className="bg-[#ebedf2]/90 backdrop-blur-md border border-slate-400/40 p-5 rounded-3xl flex flex-col justify-between shadow-md">
        <div className="flex items-center justify-between text-slate-800">
          <span className="text-xs font-black uppercase tracking-wider">UV Index</span>
          <WeatherIcon type="sunny" className="w-5 h-5" ariaLabel="Sun" />
        </div>
        <div className="my-3">
          <span className="text-3xl font-black text-slate-950">
            {current.uv_index !== undefined && current.uv_index !== null ? current.uv_index : 'N/A'}
          </span>
          {current.uv_index !== undefined && current.uv_index !== null && (
            <span className="text-xs text-amber-800 font-bold ml-2">
              {current.uv_index > 7 ? 'High' : current.uv_index > 3 ? 'Moderate' : 'Low'}
            </span>
          )}
          <p className="text-xs text-slate-700 font-medium mt-1">
            {current.uv_index !== undefined && current.uv_index !== null 
              ? (current.uv_index > 2 ? 'Sun protection recommended' : 'Low risk of UV exposure')
              : 'UV data unavailable'}
          </p>
        </div>
        <div className="text-[10px] text-slate-700 font-bold flex items-center justify-between gap-1">
          <span className="flex items-center gap-1">
            <WeatherIcon type="sunrise" className="w-4 h-4" ariaLabel="Sunrise" />
            {daily?.sunrise?.[0] ? new Date(daily.sunrise[0]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : 'N/A'}
          </span>
          <span className="flex items-center gap-1">
            <WeatherIcon type="sunset" className="w-4 h-4" ariaLabel="Sunset" />
            {daily?.sunset?.[0] ? new Date(daily.sunset[0]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }) : 'N/A'}
          </span>
        </div>
      </div>
    </section>
  );
}

export default memo(WeatherMetrics);


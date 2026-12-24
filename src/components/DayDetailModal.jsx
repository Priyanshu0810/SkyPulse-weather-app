import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import WeatherIcon from './WeatherIcon';

export default function DayDetailModal({
  selectedDayIndex,
  daily,
  onClose
}) {
  const closeButtonRef = useRef(null);

  // Close on Escape key press & autofocus close button on open
  useEffect(() => {
    if (selectedDayIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Focus close button for screen reader & keyboard context
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedDayIndex, onClose]);

  if (selectedDayIndex === null || !daily) return null;

  const dayTitle =
    selectedDayIndex === 0
      ? 'Today'
      : new Date(daily.time[selectedDayIndex] + 'T00:00:00').toLocaleDateString('en-US', {
          weekday: 'long'
        });
  const dateFormatted = new Date(
    daily.time[selectedDayIndex] + 'T00:00:00'
  ).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div
      className="fixed inset-0 bg-slate-950/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="day-detail-title"
        aria-describedby="day-detail-desc"
        className="bg-[#ebedf2] border border-slate-300 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl relative text-slate-950"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-[#dce0e8] rounded-full hover:bg-[#cfd4e1] text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 transition"
          title="Close details"
          aria-label="Close day insights"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div>
          <h3 id="day-detail-title" className="text-xl font-black text-slate-950">
            {dayTitle}
          </h3>
          <p id="day-detail-desc" className="text-xs text-slate-600 font-semibold">
            {dateFormatted}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="bg-[#dce0e8] p-3.5 rounded-2xl border border-slate-400/50 shadow-xs">
            <p className="text-xs text-slate-700 font-bold">Max Temp</p>
            <p className="text-xl font-black text-slate-950">
              {Math.round(daily.temperature_2m_max[selectedDayIndex])}°
            </p>
          </div>
          <div className="bg-[#dce0e8] p-3.5 rounded-2xl border border-slate-400/50 shadow-xs">
            <p className="text-xs text-slate-700 font-bold">Min Temp</p>
            <p className="text-xl font-black text-slate-700">
              {Math.round(daily.temperature_2m_min[selectedDayIndex])}°
            </p>
          </div>
          <div className="bg-[#dce0e8] p-3.5 rounded-2xl border border-slate-400/50 shadow-xs">
            <p className="text-xs text-slate-700 font-bold">UV Max</p>
            <p className="text-xl font-black text-amber-700">
              {daily.uv_index_max?.[selectedDayIndex] !== undefined &&
              daily.uv_index_max?.[selectedDayIndex] !== null
                ? daily.uv_index_max[selectedDayIndex]
                : 'N/A'}
            </p>
          </div>
          <div className="bg-[#dce0e8] p-3.5 rounded-2xl border border-slate-400/50 shadow-xs">
            <p className="text-xs text-slate-700 font-bold">Precipitation</p>
            <p className="text-xl font-black text-sky-700">
              {daily.precipitation_sum?.[selectedDayIndex] !== undefined &&
              daily.precipitation_sum?.[selectedDayIndex] !== null
                ? `${daily.precipitation_sum[selectedDayIndex]} mm`
                : 'N/A'}
            </p>
          </div>
        </div>

        <div className="bg-[#dce0e8] p-4 rounded-2xl border border-slate-400/50 flex justify-around text-xs text-slate-800 font-bold shadow-xs">
          <div className="flex items-center gap-2">
            <WeatherIcon type="sunrise" className="w-5 h-5" ariaLabel="Sunrise" />
            <span>
              Sunrise:{' '}
              {daily.sunrise?.[selectedDayIndex]
                ? new Date(daily.sunrise[selectedDayIndex]).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit'
                  })
                : 'N/A'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <WeatherIcon type="sunset" className="w-5 h-5" ariaLabel="Sunset" />
            <span>
              Sunset:{' '}
              {daily.sunset?.[selectedDayIndex]
                ? new Date(daily.sunset[selectedDayIndex]).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit'
                  })
                : 'N/A'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 shadow-sm"
        >
          Close Insights
        </button>
      </div>
    </div>
  );
}

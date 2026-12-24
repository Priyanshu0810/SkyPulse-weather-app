import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { RefreshCw } from 'lucide-react';
import { fetchWeatherData } from './services/weatherApi';
import { fetchAirQualityData } from './services/airQualityApi';
import { searchLocationsApi } from './services/geocodingApi';

import Header from './components/Header';
import FavoriteCities from './components/FavoriteCities';
import WeatherHero from './components/WeatherHero';
import HourlyForecast from './components/HourlyForecast';
import WeatherMetrics from './components/WeatherMetrics';
import SevenDayForecast from './components/SevenDayForecast';
import DayDetailModal from './components/DayDetailModal';

const STORAGE_KEY = 'skypulse_favorites';
const WIND_UNIT = 'kmh';

const DEFAULT_FAVORITES = [
  { name: 'Delhi', country: 'India', latitude: 28.6139, longitude: 77.2090 },
  { name: 'Mumbai', country: 'India', latitude: 19.0760, longitude: 72.8777 },
  { name: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { name: 'Tokyo', country: 'Japan', latitude: 35.6762, longitude: 139.6503 },
  { name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.0060 }
];

function parseWeatherCondition(code, isDay = 1) {
  if (!isDay) {
    switch (code) {
      case 0:
        return { text: 'Clear Night', iconType: 'clear-night', gradient: 'from-slate-900 via-indigo-950 to-slate-900', category: 'night' };
      case 1:
      case 2:
        return { text: 'Partly Cloudy Night', iconType: 'cloudy-night', gradient: 'from-slate-800 via-slate-900 to-indigo-950', category: 'cloudy-night' };
      case 3:
        return { text: 'Overcast Night', iconType: 'overcast', gradient: 'from-slate-700 via-slate-800 to-slate-900', category: 'cloudy' };
      case 45:
      case 48:
        return { text: 'Foggy Night', iconType: 'fog', gradient: 'from-slate-700 via-zinc-800 to-slate-900', category: 'fog' };
      case 51:
      case 53:
      case 55:
        return { text: 'Night Drizzle', iconType: 'drizzle', gradient: 'from-slate-800 via-blue-950 to-slate-900', category: 'rain' };
      case 61:
      case 63:
        return { text: 'Night Rain', iconType: 'rain', gradient: 'from-indigo-950 via-slate-900 to-slate-950', category: 'rain' };
      case 65:
        return { text: 'Heavy Night Rain', iconType: 'heavy-rain', gradient: 'from-indigo-950 via-slate-900 to-slate-950', category: 'heavy-rain' };
      case 71:
      case 73:
      case 75:
        return { text: 'Night Snow', iconType: 'snow', gradient: 'from-slate-800 via-indigo-950 to-blue-950', category: 'snow' };
      case 80:
      case 81:
      case 82:
        return { text: 'Night Showers', iconType: 'heavy-rain', gradient: 'from-slate-900 via-blue-950 to-slate-900', category: 'rain' };
      case 95:
      case 96:
      case 99:
        return { text: 'Night Thunderstorm', iconType: 'thunderstorm', gradient: 'from-purple-950 via-slate-950 to-black', category: 'thunder' };
      default:
        return { text: 'Clear Night', iconType: 'clear-night', gradient: 'from-slate-900 via-indigo-950 to-slate-900', category: 'night' };
    }
  }

  switch (code) {
    case 0:
      return { text: 'Sunny', iconType: 'sunny', gradient: 'from-amber-400 via-orange-400 to-amber-600', category: 'sunny' };
    case 1:
      return { text: 'Mainly Clear', iconType: 'sunny', gradient: 'from-sky-400 via-blue-500 to-amber-400', category: 'partly-cloudy' };
    case 2:
      return { text: 'Partly Cloudy', iconType: 'partly-cloudy', gradient: 'from-sky-400 via-slate-400 to-indigo-500', category: 'cloudy' };
    case 3:
      return { text: 'Overcast', iconType: 'overcast', gradient: 'from-slate-500 via-zinc-600 to-slate-700', category: 'cloudy' };
    case 45:
    case 48:
      return { text: 'Foggy Mist', iconType: 'fog', gradient: 'from-slate-400 via-zinc-500 to-stone-600', category: 'fog' };
    case 51:
    case 53:
    case 55:
      return { text: 'Light Drizzle', iconType: 'drizzle', gradient: 'from-sky-500 via-blue-600 to-slate-700', category: 'rain' };
    case 61:
    case 63:
      return { text: 'Moderate Rain', iconType: 'rain', gradient: 'from-blue-600 via-indigo-600 to-slate-800', category: 'rain' };
    case 65:
      return { text: 'Heavy Rainfall', iconType: 'heavy-rain', gradient: 'from-indigo-700 via-slate-800 to-blue-900', category: 'heavy-rain' };
    case 71:
    case 73:
    case 75:
      return { text: 'Snowfall', iconType: 'snow', gradient: 'from-cyan-300 via-blue-400 to-indigo-500', category: 'snow' };
    case 80:
    case 81:
    case 82:
      return { text: 'Rain Showers', iconType: 'heavy-rain', gradient: 'from-blue-500 via-sky-600 to-slate-700', category: 'rain' };
    case 95:
    case 96:
    case 99:
      return { text: 'Severe Thunderstorm', iconType: 'thunderstorm', gradient: 'from-purple-800 via-indigo-900 to-slate-950', category: 'thunder' };
    default:
      return { text: 'Clear', iconType: 'sunny', gradient: 'from-blue-500 via-sky-500 to-indigo-600', category: 'sunny' };
  }
}

function calculateAirQualityInfo(aqi) {
  if (aqi === null || aqi === undefined) {
    return {
      category: 'Data Unavailable',
      color: 'bg-slate-700',
      textColor: 'text-slate-400',
      advice: 'Air quality index is currently unavailable for this region.'
    };
  }
  const safeAqi = Math.max(0, Math.round(aqi));
  if (safeAqi <= 50) {
    return {
      category: 'Good',
      color: 'bg-emerald-500',
      textColor: 'text-emerald-400',
      advice: 'Air quality is satisfactory and poses little to no health risk.'
    };
  }
  if (safeAqi <= 100) {
    return {
      category: 'Moderate',
      color: 'bg-yellow-500',
      textColor: 'text-yellow-400',
      advice: 'Air quality is acceptable; however, sensitive people may feel mild discomfort.'
    };
  }
  if (safeAqi <= 150) {
    return {
      category: 'Unhealthy for Sensitive',
      color: 'bg-orange-500',
      textColor: 'text-orange-400',
      advice: 'Members of sensitive groups may experience health effects. Limit long workouts outdoors.'
    };
  }
  if (safeAqi <= 200) {
    return {
      category: 'Unhealthy',
      color: 'bg-rose-500',
      textColor: 'text-rose-400',
      advice: 'Everyone may begin to experience health effects. Wear a mask outdoors.'
    };
  }
  return {
    category: 'Hazardous',
    color: 'bg-purple-600',
    textColor: 'text-purple-400',
    advice: 'Health alert: Serious risk of health effects. Keep doors and windows closed.'
  };
}

function getLocationId(loc) {
  if (!loc || loc.latitude === undefined || loc.longitude === undefined) return '';
  return `${Number(loc.latitude).toFixed(3)},${Number(loc.longitude).toFixed(3)}`;
}

export default function App() {
  const [location, setLocation] = useState(DEFAULT_FAVORITES[0]);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const [tempUnit, setTempUnit] = useState('celsius');

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const [selectedDayIndex, setSelectedDayIndex] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
    return DEFAULT_FAVORITES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage write errors
    }
  }, [favorites]);

  // Fetch weather & AQI whenever location, unit, or retry changes
  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [weather, aqi] = await Promise.all([
          fetchWeatherData(location.latitude, location.longitude, tempUnit, WIND_UNIT, controller.signal),
          fetchAirQualityData(location.latitude, location.longitude, controller.signal)
        ]);
        setWeatherData({ weather, aqi });
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Failed to fetch weather data.');
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [location.latitude, location.longitude, tempUnit, retryCount]);

  // Debounced city search with abort support
  useEffect(() => {
    if (!searchQuery || searchQuery.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    setIsSearching(true);

    const timer = setTimeout(async () => {
      try {
        const results = await searchLocationsApi(searchQuery, controller.signal);
        setSearchResults(results);
        setIsSearching(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setIsSearching(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  const handleUseCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
          const res = await fetch(url);
          const data = await res.json();
          setLocation({
            name: data.city || data.locality || 'Current Location',
            country: data.countryName || '',
            latitude,
            longitude
          });
        } catch {
          setLocation({ name: 'Current Location', country: '', latitude, longitude });
        }
      },
      (geoErr) => {
        setLoading(false);
        setError(`Could not access your location: ${geoErr.message}`);
      }
    );
  }, []);

  const handleSelectLocation = useCallback((newLoc) => {
    setLocation((prev) => (getLocationId(prev) === getLocationId(newLoc) ? prev : newLoc));
  }, []);

  const toggleFavoriteLocation = useCallback(() => {
    const currentId = getLocationId(location);
    setFavorites((prev) =>
      prev.some((f) => getLocationId(f) === currentId)
        ? prev.filter((f) => getLocationId(f) !== currentId)
        : [{ ...location }, ...prev]
    );
  }, [location]);

  const handleCloseModal = useCallback(() => {
    setSelectedDayIndex(null);
  }, []);

  const isCurrentFavorite = useMemo(
    () => favorites.some((f) => getLocationId(f) === getLocationId(location)),
    [favorites, location]
  );

  const current = weatherData?.weather?.current;
  const hourly = weatherData?.weather?.hourly;
  const daily = weatherData?.weather?.daily;
  const aqiRaw = weatherData?.aqi?.current?.us_aqi ?? null;
  const pm25Raw = weatherData?.aqi?.current?.pm2_5 ?? null;

  const aqiInfo = useMemo(() => calculateAirQualityInfo(aqiRaw), [aqiRaw]);
  const currentCondition = useMemo(
    () => (current ? parseWeatherCondition(current.weather_code, current.is_day) : null),
    [current?.weather_code, current?.is_day]
  );

  return (
    <div className="min-h-screen bg-[rgb(164,168,179)] text-slate-900 font-sans p-4 md:p-8 selection:bg-sky-500 selection:text-white">
      <main className="max-w-6xl mx-auto space-y-6">
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchResults={searchResults}
          setSearchResults={setSearchResults}
          isSearching={isSearching}
          onSelectLocation={handleSelectLocation}
          onUseCurrentLocation={handleUseCurrentLocation}
          tempUnit={tempUnit}
          setTempUnit={setTempUnit}
        />

        <FavoriteCities
          favorites={favorites}
          currentLocation={location}
          onSelectFavorite={handleSelectLocation}
          getLocationId={getLocationId}
        />

        {error && (
          <div
            role="alert"
            className="p-6 bg-rose-100/90 border border-rose-300 text-rose-950 rounded-3xl text-center space-y-2 shadow-md"
          >
            <p className="font-bold text-base">{error}</p>
            <button
              type="button"
              onClick={() => setRetryCount((c) => c + 1)}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 shadow-sm"
            >
              Retry
            </button>
          </div>
        )}

        {loading && !weatherData && !error && (
          <div
            role="status"
            aria-live="polite"
            className="h-96 rounded-3xl bg-[#ebedf2]/90 border border-slate-400/40 flex flex-col items-center justify-center gap-3 shadow-md"
          >
            <RefreshCw className="w-8 h-8 text-sky-700 animate-spin" aria-hidden="true" />
            <p className="text-sm text-slate-700 font-semibold">Loading weather data...</p>
          </div>
        )}

        {current && (
          <div className="space-y-6">
            <WeatherHero
              location={location}
              current={current}
              currentCondition={currentCondition}
              isCurrentFavorite={isCurrentFavorite}
              onToggleFavorite={toggleFavoriteLocation}
              windUnit={WIND_UNIT}
              isRefreshing={loading}
            />

            <HourlyForecast
              hourly={hourly}
              parseWeatherCondition={parseWeatherCondition}
            />

            <WeatherMetrics
              current={current}
              daily={daily}
              aqiRaw={aqiRaw}
              pm25Raw={pm25Raw}
              aqiInfo={aqiInfo}
              windUnit={WIND_UNIT}
            />

            <SevenDayForecast
              daily={daily}
              parseWeatherCondition={parseWeatherCondition}
              onSelectDay={setSelectedDayIndex}
            />
          </div>
        )}

        <DayDetailModal
          selectedDayIndex={selectedDayIndex}
          daily={daily}
          onClose={handleCloseModal}
        />
      </main>
    </div>
  );
}

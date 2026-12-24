const CACHE_DURATION_MS = 5 * 60 * 1000;
const weatherCache = new Map();
const pendingWeatherRequests = new Map();

function createCacheKey(lat, lon, tempUnit, windUnit) {
  return `${lat}:${lon}:${tempUnit}:${windUnit}`;
}

// Wrap a shared promise so aborting one caller doesn't cancel it for others.
function attachSignal(promise, signal) {
  if (!signal) return promise;
  if (signal.aborted) {
    return Promise.reject(new DOMException('The user aborted a request.', 'AbortError'));
  }

  return new Promise((resolve, reject) => {
    const onAbort = () => {
      signal.removeEventListener('abort', onAbort);
      reject(new DOMException('The user aborted a request.', 'AbortError'));
    };

    signal.addEventListener('abort', onAbort);
    promise
      .then((res) => {
        signal.removeEventListener('abort', onAbort);
        resolve(res);
      })
      .catch((err) => {
        signal.removeEventListener('abort', onAbort);
        reject(err);
      });
  });
}

export async function fetchWeatherData(lat, lon, tempUnit = 'celsius', windUnit = 'kmh', signal) {
  const cacheKey = createCacheKey(lat, lon, tempUnit, windUnit);
  const cached = weatherCache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION_MS) {
    if (signal?.aborted) {
      throw new DOMException('The user aborted a request.', 'AbortError');
    }
    return cached.data;
  }

  if (pendingWeatherRequests.has(cacheKey)) {
    return attachSignal(pendingWeatherRequests.get(cacheKey), signal);
  }

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m,uv_index` +
    `&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m,is_day` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max` +
    `&temperature_unit=${tempUnit}&wind_speed_unit=${windUnit}&precipitation_unit=mm&timezone=auto&forecast_days=7`;

  const request = (async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        if (res.status === 429) {
          throw new Error('Weather API rate limit reached. Please wait a moment and try again.');
        }
        throw new Error(`Weather service is currently unavailable (${res.status}). Please try again.`);
      }

      const data = await res.json();
      weatherCache.set(cacheKey, { data, timestamp: Date.now() });
      return data;
    } finally {
      pendingWeatherRequests.delete(cacheKey);
    }
  })();

  pendingWeatherRequests.set(cacheKey, request);
  return attachSignal(request, signal);
}

export function clearWeatherCache() {
  weatherCache.clear();
  pendingWeatherRequests.clear();
}

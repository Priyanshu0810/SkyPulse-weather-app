const CACHE_DURATION_MS = 5 * 60 * 1000;
const aqiCache = new Map();
const pendingAqiRequests = new Map();

function createCacheKey(lat, lon) {
  return `${lat}:${lon}`;
}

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

export async function fetchAirQualityData(lat, lon, signal) {
  const cacheKey = createCacheKey(lat, lon);
  const cached = aqiCache.get(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_DURATION_MS) {
    if (signal?.aborted) {
      throw new DOMException('The user aborted a request.', 'AbortError');
    }
    return cached.data;
  }

  if (pendingAqiRequests.has(cacheKey)) {
    return attachSignal(pendingAqiRequests.get(cacheKey), signal);
  }

  const url =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}` +
    `&current=us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone`;

  const request = (async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const data = await res.json();
      if (data) {
        aqiCache.set(cacheKey, { data, timestamp: Date.now() });
      }
      return data;
    } catch {
      return null;
    } finally {
      pendingAqiRequests.delete(cacheKey);
    }
  })();

  pendingAqiRequests.set(cacheKey, request);
  return attachSignal(request, signal);
}

export function clearAirQualityCache() {
  aqiCache.clear();
  pendingAqiRequests.clear();
}

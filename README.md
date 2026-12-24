# SkyPulse

A clean, fast weather dashboard built with React, Vite, and Tailwind CSS. Uses free Open-Meteo APIs for real-time weather, 24-hour forecasts, 7-day outlooks, air quality, and city search—no API keys required.

## Features

- Real-time weather and feels-like temperature
- 24-hour scrollable forecast timeline
- 7-day extended forecast with day detail modal
- Air Quality Index (AQI), PM2.5, UV index, wind, humidity, and sunrise/sunset times
- Debounced city search with full keyboard navigation
- GPS current location support
- Bookmark favorite cities (saved in `localStorage`)
- Celsius / Fahrenheit unit toggle
- In-memory caching (5 min), duplicate-request protection, and `AbortController` cancellation
- Custom vector logo and weather icon set

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide React
- **Backend / Dev Server:** Express (serves Vite in dev and static `dist/` in production)
- **APIs (Free / No Key):** Open-Meteo Weather API, Air Quality API, Geocoding API, BigDataCloud Reverse Geocoding

## Project Structure

```text
├── src/
│   ├── components/
│   │   ├── DayDetailModal.jsx
│   │   ├── FavoriteCities.jsx
│   │   ├── Header.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SevenDayForecast.jsx
│   │   ├── SkyPulseLogo.jsx
│   │   ├── WeatherHero.jsx
│   │   ├── WeatherIcon.jsx
│   │   └── WeatherMetrics.jsx
│   ├── services/
│   │   ├── airQualityApi.js
│   │   ├── geocodingApi.js
│   │   └── weatherApi.js
│   ├── App.jsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── server.ts
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Priyanshu0810/SkyPulse-weather-app.git
   cd SkyPulse-weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

No API keys are required. You can optionally set `PORT` (defaults to `3000`). See `.env.example`.

## Author

- **Priyanshu** — [@Priyanshu0810](https://github.com/Priyanshu0810)

## License

MIT — feel free to use and customize this project.
"# SkyPulse-weather-app" 

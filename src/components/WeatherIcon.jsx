import React from 'react';
export default function WeatherIcon({
  type = 'sunny',
  className = 'w-6 h-6',
  ariaLabel
}) {
  const iconType = (type || 'sunny').toLowerCase();

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}
      role="img"
      aria-label={ariaLabel || iconType}
    >
      {renderIcon(iconType)}
    </span>
  );
}

function renderIcon(type) {
  switch (type) {
    // Sunny / Clear day
    case 'sunny':
    case 'clear':
    case 'clear-day':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* 8 Sun Rays */}
          <line x1="32" y1="6" x2="32" y2="14" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="32" y1="50" x2="32" y2="58" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="6" y1="32" x2="14" y2="32" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="50" y1="32" x2="58" y2="32" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="13.6" y1="13.6" x2="19.3" y2="19.3" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="44.7" y1="44.7" x2="50.4" y2="50.4" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="13.6" y1="50.4" x2="19.3" y2="44.7" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="44.7" y1="19.3" x2="50.4" y2="13.6" stroke="#FFC814" strokeWidth="4.5" strokeLinecap="round" />
          {/* Central Sun Disc */}
          <circle cx="32" cy="32" r="13" fill="#FFC814" />
        </svg>
      );

    // Clear night
    case 'night':
    case 'clear-night':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Crescent Moon */}
          <path
            d="M34 10 C22 10 12 20 12 32 C12 44 22 54 34 54 C39.5 54 44.5 52 48.5 48.5 C36.5 48 27 38.5 27 26.5 C27 19.5 30.5 13.5 36 10.5 C35.3 10.2 34.7 10 34 10 Z"
            fill="#FFFFFF"
          />
          {/* Golden Star */}
          <path
            d="M48 24 L49.5 27.5 L53 28 L50.5 30.5 L51 34 L48 32 L45 34 L45.5 30.5 L43 28 L46.5 27.5 Z"
            fill="#FFC814"
          />
          {/* Secondary Star */}
          <path
            d="M55 14 L56 16 L58 16.5 L56.5 18 L57 20 L55 19 L53 20 L53.5 18 L52 16.5 L54 16 Z"
            fill="#94A3B8"
          />
        </svg>
      );

    // Partly cloudy day
    case 'partly-cloudy':
    case 'partly-cloudy-day':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Sun Behind Cloud */}
          <g>
            <line x1="26" y1="10" x2="26" y2="15" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="14" y1="15" x2="17.5" y2="18.5" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="10" y1="26" x2="15" y2="26" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="38" y1="15" x2="34.5" y2="18.5" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="26" cy="26" r="11" fill="#FFC814" />
          </g>
          {/* Foreground Crisp White Cloud */}
          <path
            d="M24 50 C18 50 14 45.5 14 39.5 C14 34 18 30 23.5 29.5 C25 21.5 32 16 40 16 C47.5 16 53.5 21 55.5 28 C60 28.5 63.5 32.5 63.5 37.5 C63.5 42.5 59.5 46.5 54.5 47 L24 50 Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    // Cloudy night
    case 'cloudy-night':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Golden Crescent Moon Peeking Behind */}
          <path
            d="M44 14 C39 14 35 18 35 23 C35 27 37.5 30 41 31.5 C36.5 31.5 33 28 33 23 C33 19 35.5 15.5 39 14 C40.5 13.5 42.5 13.5 44 14 Z"
            fill="#FFFFFF"
          />
          {/* Stars */}
          <path d="M20 18 L21 20 L23 20.5 L21.5 22 L22 24 L20 23 L18 24 L18.5 22 L17 20.5 L19 20 Z" fill="#FFC814" />
          <path d="M13 25 L13.5 26.5 L15 27 L14 28 L14.5 29.5 L13 29 L11.5 29.5 L12 28 L11 27 L12.5 26.5 Z" fill="#94A3B8" />
          {/* Slate Storm/Night Cloud */}
          <path
            d="M18 52 C13 52 9.5 48 9.5 43 C9.5 38.5 13 35 17.5 34.5 C18.5 27.5 24.5 22.5 31.5 22.5 C38 22.5 43.5 27 45 33 C49 33.5 52 37 52 41 C52 45.5 48.5 49 44 49.5 L18 52 Z"
            fill="#64748B"
          />
        </svg>
      );

    // Overcast / cloudy
    case 'cloudy':
    case 'overcast':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Sun peaking behind back cloud */}
          <circle cx="44" cy="22" r="9" fill="#FFC814" />
          {/* Back Slate Cloud */}
          <path
            d="M18 42 C13 42 9.5 38.5 9.5 34 C9.5 30 12.5 27 16.5 26.5 C17.5 20.5 23 16 29.5 16 C35.5 16 40.5 20 42 25.5 C45.5 26 48 29 48 33 C48 37 45 40 41 40.5 L18 42 Z"
            fill="#64748B"
          />
          {/* Front Crisp White Cloud */}
          <path
            d="M24 54 C19 54 15.5 50.5 15.5 46 C15.5 42 18.5 39 22.5 38.5 C23.5 32.5 29 28 35.5 28 C41.5 28 46.5 32 48 37.5 C51.5 38 54 41 54 45 C54 49 51 52 47 52.5 L24 54 Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    // Drizzle
    case 'drizzle':
    case 'sun-rain':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Sun Behind Cloud */}
          <circle cx="20" cy="20" r="10" fill="#FFC814" />
          {/* Cloud */}
          <path
            d="M20 40 C15.5 40 12 36.5 12 32 C12 28 15 25 19 24.5 C20 18.5 25.5 14 32 14 C38.5 14 43.5 18 45 23.5 C49 24 52 27 52 31 C52 35.5 48.5 39 44 39.5 L20 40 Z"
            fill="#FFFFFF"
          />
          {/* Drizzle Droplets */}
          <circle cx="22" cy="47" r="1.8" fill="#38BDF8" />
          <circle cx="28" cy="47" r="1.8" fill="#38BDF8" />
          <circle cx="34" cy="47" r="1.8" fill="#38BDF8" />
          <circle cx="40" cy="47" r="1.8" fill="#38BDF8" />
          <circle cx="25" cy="53" r="1.8" fill="#38BDF8" />
          <circle cx="31" cy="53" r="1.8" fill="#38BDF8" />
          <circle cx="37" cy="53" r="1.8" fill="#38BDF8" />
          <circle cx="28" cy="58" r="1.8" fill="#38BDF8" />
          <circle cx="34" cy="58" r="1.8" fill="#38BDF8" />
        </svg>
      );

    // Rain / showers
    case 'rain':
    case 'showers':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Cloud */}
          <path
            d="M18 36 C13 36 9.5 32.5 9.5 28 C9.5 24 12.5 21 16.5 20.5 C17.5 14.5 23 10 29.5 10 C35.5 10 40.5 14 42 19.5 C45.5 20 48 23 48 27 C48 31 45 34 41 34.5 L18 36 Z"
            fill="#FFFFFF"
          />
          {/* Columns of Blue Rain Drops */}
          <circle cx="18" cy="43" r="2" fill="#38BDF8" />
          <circle cx="26" cy="43" r="2" fill="#38BDF8" />
          <circle cx="34" cy="43" r="2" fill="#38BDF8" />
          <circle cx="42" cy="43" r="2" fill="#38BDF8" />

          <circle cx="18" cy="49" r="2" fill="#38BDF8" />
          <circle cx="26" cy="49" r="2" fill="#38BDF8" />
          <circle cx="34" cy="49" r="2" fill="#38BDF8" />
          <circle cx="42" cy="49" r="2" fill="#38BDF8" />

          <circle cx="18" cy="55" r="2" fill="#38BDF8" />
          <circle cx="26" cy="55" r="2" fill="#38BDF8" />
          <circle cx="34" cy="55" r="2" fill="#38BDF8" />
          <circle cx="42" cy="55" r="2" fill="#38BDF8" />
        </svg>
      );

    // Heavy rain
    case 'heavy-rain':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Cloud */}
          <path
            d="M18 36 C13 36 9.5 32.5 9.5 28 C9.5 24 12.5 21 16.5 20.5 C17.5 14.5 23 10 29.5 10 C35.5 10 40.5 14 42 19.5 C45.5 20 48 23 48 27 C48 31 45 34 41 34.5 L18 36 Z"
            fill="#FFFFFF"
          />
          {/* Diagonal Heavy Rain Streaks */}
          <line x1="20" y1="41" x2="16" y2="55" stroke="#38BDF8" strokeWidth="2.7" strokeLinecap="round" />
          <line x1="28" y1="41" x2="24" y2="55" stroke="#38BDF8" strokeWidth="2.7" strokeLinecap="round" />
          <line x1="36" y1="41" x2="32" y2="55" stroke="#38BDF8" strokeWidth="2.7" strokeLinecap="round" />
          <line x1="44" y1="41" x2="40" y2="55" stroke="#38BDF8" strokeWidth="2.7" strokeLinecap="round" />
        </svg>
      );

    // Thunderstorm
    case 'thunder':
    case 'thunderstorm':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Slate Storm Cloud */}
          <path
            d="M18 38 C13 38 9.5 34.5 9.5 30 C9.5 26 12.5 23 16.5 22.5 C17.5 16.5 23 12 29.5 12 C35.5 12 40.5 16 42 21.5 C45.5 22 48 25 48 29 C48 33 45 36 41 36.5 L18 38 Z"
            fill="#64748B"
          />
          {/* Golden Lightning Bolt */}
          <path
            d="M31 34 L25 46 L31 46 L27 58 L37 44 L31 44 L34 34 Z"
            fill="#FFC814"
          />
        </svg>
      );

    // Snow / winter
    case 'snow':
    case 'winter':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* 3 Main Axes */}
          <line x1="32" y1="10" x2="32" y2="54" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="13" y1="21" x2="51" y2="43" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="13" y1="43" x2="51" y2="21" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />

          {/* Top & Bottom Branch Chevrons */}
          <path d="M26 17 L32 23 L38 17" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 47 L32 41 L38 47" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Top-Right & Bottom-Left Branch Chevrons */}
          <path d="M47 16 L43 23 L49 28" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 48 L21 41 L15 36" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {/* Top-Left & Bottom-Right Branch Chevrons */}
          <path d="M17 16 L21 23 L15 28" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M47 48 L43 41 L49 36" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // Fog / mist
    case 'fog':
    case 'mist':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Cloud */}
          <path
            d="M18 36 C13 36 9.5 32.5 9.5 28 C9.5 24 12.5 21 16.5 20.5 C17.5 14.5 23 10 29.5 10 C35.5 10 40.5 14 42 19.5 C45.5 20 48 23 48 27 C48 31 45 34 41 34.5 L18 36 Z"
            fill="#FFFFFF"
          />
          {/* Horizontal Fog Dashes */}
          <line x1="16" y1="43" x2="26" y2="43" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="30" y1="43" x2="48" y2="43" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />

          <line x1="12" y1="49" x2="34" y2="49" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="38" y1="49" x2="52" y2="49" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />

          <line x1="18" y1="55" x2="30" y2="55" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="55" x2="46" y2="55" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // Wind / breeze
    case 'wind':
    case 'breeze':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Top Breeze line */}
          <path
            d="M12 24 H42 C46.5 24 50 20.5 50 16 C50 11.5 46.5 8 42 8 C37.5 8 34 11.5 34 16"
            stroke="#94A3B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Middle Breeze line */}
          <path
            d="M8 34 H48 C52.5 34 56 37.5 56 42 C56 46.5 52.5 50 48 50 C43.5 50 40 46.5 40 42"
            stroke="#94A3B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Bottom Breeze line */}
          <path
            d="M14 44 H32 C35.5 44 38 46.5 38 50 C38 53.5 35.5 56 32 56 C28.5 56 26 53.5 26 50"
            stroke="#94A3B8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      );

    // Sunrise
    case 'sunrise':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Rays */}
          <line x1="32" y1="12" x2="32" y2="18" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="16" y1="18" x2="20.5" y2="22.5" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="18" x2="43.5" y2="22.5" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          {/* Rising Half Sun */}
          <path d="M18 36 A14 14 0 0 1 46 36 Z" fill="#FFC814" />
          {/* Horizon Line */}
          <line x1="10" y1="36" x2="54" y2="36" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          {/* Upward Triangle Indicator */}
          <polygon points="32,42 26,50 38,50" fill="#FFFFFF" />
        </svg>
      );

    // Sunset
    case 'sunset':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          {/* Rays */}
          <line x1="32" y1="14" x2="32" y2="20" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="18" y1="20" x2="22.5" y2="24.5" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="46" y1="20" x2="41.5" y2="24.5" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          {/* Setting Half Sun */}
          <path d="M20 36 A12 12 0 0 1 44 36 Z" fill="#FFC814" />
          {/* Horizon Line */}
          <line x1="10" y1="36" x2="54" y2="36" stroke="#FFC814" strokeWidth="3.5" strokeLinecap="round" />
          {/* Downward Triangle Indicator */}
          <polygon points="32,50 26,42 38,42" fill="#FFFFFF" />
        </svg>
      );

    // Default fallback to Sunny
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
          <circle cx="32" cy="32" r="13" fill="#FFC814" />
          <line x1="32" y1="6" x2="32" y2="14" stroke="#FFC814" strokeWidth="4" strokeLinecap="round" />
          <line x1="32" y1="50" x2="32" y2="58" stroke="#FFC814" strokeWidth="4" strokeLinecap="round" />
          <line x1="6" y1="32" x2="14" y2="32" stroke="#FFC814" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="32" x2="58" y2="32" stroke="#FFC814" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
}

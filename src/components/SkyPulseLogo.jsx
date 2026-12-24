import React from 'react';

export default function SkyPulseLogo({ className = "w-10 h-10", ariaLabel = "SkyPulse Logo" }) {
  return (
    <div
      className={`${className} rounded-2xl overflow-hidden shadow-md shadow-sky-600/30 shrink-0 select-none flex items-center justify-center relative bg-gradient-to-b from-[#2582e6] via-[#1a73e8] to-[#1258ca]`}
      aria-label={ariaLabel}
      role="img"
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Sun Gradient */}
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF275" />
            <stop offset="65%" stopColor="#FFC814" />
            <stop offset="100%" stopColor="#FA9E05" />
          </radialGradient>

          {/* Sun Outer Ambient Aura */}
          <radialGradient id="sunAura" cx="70%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#FFE066" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFBA08" stopOpacity="0" />
          </radialGradient>

          {/* Cloud Base Gradient */}
          <linearGradient id="cloudGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="60%" stopColor="#F0F5FF" />
            <stop offset="100%" stopColor="#D9E6FC" />
          </linearGradient>

          {/* Cloud Sunlight Translucency Highlight */}
          <radialGradient id="cloudSunShine" cx="70%" cy="30%" r="45%">
            <stop offset="0%" stopColor="#FFF7B2" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Soft Shadow Under Cloud */}
          <filter id="cloudShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#0d3b82" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Ambient Sun Aura Glow */}
        <circle cx="70" cy="38" r="28" fill="url(#sunAura)" />

        {/* Golden Sun */}
        <circle cx="70" cy="38" r="20" fill="url(#sunGlow)" />

        {/* Cloud with Soft Shadows and Sunlight Glow */}
        <g filter="url(#cloudShadow)">
          {/* Base Cloud Silhouette */}
          <path
            d="M28 72 C20 72 15 66 15 58 C15 50.5 20.5 45 28 44.5 C29.5 35 37.5 28 47.5 28 C56.5 28 64 34 66.5 42.5 C72 43 76.5 47.5 76.5 53.5 C76.5 54.5 76.3 55.5 76 56.5 C80.5 58 84 62.5 84 68 C84 74.5 79 79 72.5 79 L28 79 C22 79 17 76 15 72 Z"
            fill="url(#cloudGrad)"
          />

          {/* Translucent Sun Glow passing through Cloud */}
          <path
            d="M47 30 C56 30 63.5 35.5 66 43.5 C71 44 75 48 75.5 53.5 C75 56.5 72.5 61 67 63 C60 66 52 64 45 58 C38 52 40 34 47 30 Z"
            fill="url(#cloudSunShine)"
          />
        </g>
      </svg>
    </div>
  );
}

import React from 'react';

/**
 * Think2xCreate Branded Infinity Page Loader
 * Reproduces the exact supplied infinity SVG stroke-dasharray / stroke-dashoffset animation
 * themed with Think2xCreate brand colors (#FFC400 Yellow & #111827 Dark Navy on #FFFCF5).
 */
const Loader = ({ fullScreen = false, className = '', label = 'Loading Think2xCreate...' }) => {
  const containerClasses = fullScreen
    ? 'fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FFFCF5]/95 backdrop-blur-sm'
    : `w-full min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center bg-[#FFFCF5]/70 ${className}`;

  return (
    <div className={containerClasses} role="status" aria-live="polite" aria-label={label}>
      <div className="relative flex flex-col items-center justify-center select-none">
        <div className="relative w-44 sm:w-56 h-24 sm:h-28 flex items-center justify-center">
          <svg
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
            viewBox="0 0 187.3 93.7"
            aria-hidden="true"
          >
            <path
              d="M93.9,46.4c9.3,9.5,13.8,17.9,23.5,17.9s17.5-7.8,17.5-17.5s-7.8-17.6-17.5-17.5c-9.7,0.1-13.3,7.2-22.1,17.1 c-8.9,8.8-15.7,17.9-25.4,17.9s-17.5-7.8-17.5-17.5s7.8-17.5,17.5-17.5S86.2,38.6,93.9,46.4z"
              strokeMiterlimit={10}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth={4.5}
              fill="none"
              id="t2xc-outline"
              stroke="#FFC400"
            />
            <path
              d="M93.9,46.4c9.3,9.5,13.8,17.9,23.5,17.9s17.5-7.8,17.5-17.5s-7.8-17.6-17.5-17.5c-9.7,0.1-13.3,7.2-22.1,17.1 c-8.9,8.8-15.7,17.9-25.4,17.9s-17.5-7.8-17.5-17.5s7.8-17.5,17.5-17.5S86.2,38.6,93.9,46.4z"
              strokeMiterlimit={10}
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth={4.5}
              stroke="#111827"
              fill="none"
              opacity={0.12}
              id="t2xc-outline-bg"
            />
          </svg>
        </div>

        <div className="mt-1 text-center">
          <span className="text-base sm:text-lg font-black tracking-tight text-[#111827] font-display">
            Think<span className="text-[#FFC400]">2x</span>Create
          </span>
        </div>
      </div>
    </div>
  );
};

export default Loader;

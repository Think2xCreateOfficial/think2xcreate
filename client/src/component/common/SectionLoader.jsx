import React from 'react';

const SectionLoader = ({ height = 'min-h-[280px]' }) => {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center bg-[#FFFCF5] border border-[#F0E9DD] rounded-3xl ${height}`}
      role="status"
      aria-label="Loading section"
    >
      <svg
        className="w-32 h-16"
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
          className="t2xc-infinity-outline"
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
  );
};

export default SectionLoader;

import React from 'react';

export default function BrandLogo({ width = 46, height = 46, className = "", style = {} }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block", flexShrink: 0, ...style }}
    >
      {/* Outer Green Swoosh Arc */}
      <path
        d="M 50 175 C 10 145 2 75 42 35 C 75 -2 145 2 172 45 C 178 55 180 70 178 85"
        stroke="#066A2B"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Top Right Leaf */}
      <path
        d="M 138 38 C 162 10 188 18 184 52 C 160 64 142 48 138 38 Z"
        fill="#066A2B"
      />
      <path
        d="M 140 38 C 162 26 178 30 184 52"
        stroke="#04471C"
        strokeWidth="2"
        fill="none"
      />

      {/* Left Small Leaves */}
      <path
        d="M 32 106 C 18 90 32 76 48 86 C 45 100 36 108 32 106 Z"
        fill="#066A2B"
      />
      <path
        d="M 46 114 C 36 126 52 134 60 118 C 58 110 50 112 46 114 Z"
        fill="#066A2B"
      />

      {/* Medical Cross in Center Top */}
      <g transform="translate(100, 68)">
        {/* Cross Base */}
        <path
          d="M -18 -42 H 18 V -18 H 42 V 18 H 18 V 42 H -18 V 18 H -42 V -18 H -18 Z"
          fill="#066A2B"
        />
        {/* ECG Heartbeat Line inside Cross */}
        <path
          d="M -36 0 H -18 L -10 -16 L -2 18 L 6 -20 L 12 10 L 18 0 H 36"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Dark Navy Blue Curved Road */}
      <path
        d="M 16 130 C 40 112 115 108 178 155 C 138 190 72 192 16 130 Z"
        fill="#081B3B"
      />
      {/* Road Center Line (Dashed) */}
      <path
        d="M 28 130 C 65 120 118 120 162 150"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeDasharray="9 6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Delivery Truck on the Road */}
      <g transform="translate(110, 100)">
        {/* Truck Cargo Body */}
        <rect x="0" y="0" width="48" height="32" rx="4" fill="#081B3B" stroke="#FFFFFF" strokeWidth="1.8" />
        {/* Truck Cabin */}
        <path d="M 48 10 H 64 C 69 10 72 14 72 20 V 32 H 48 Z" fill="#081B3B" stroke="#FFFFFF" strokeWidth="1.8" />
        {/* Cabin Window */}
        <path d="M 54 13 H 62 C 64 13 65 15 65 18 V 23 H 54 Z" fill="#FFFFFF" opacity="0.95" />
        
        {/* Medical Cross Emblem on Cargo Side */}
        <rect x="18" y="8" width="13" height="15" rx="2" fill="#FFFFFF" />
        <path d="M 21 15.5 H 28 M 24.5 12 V 19" stroke="#066A2B" strokeWidth="3" strokeLinecap="round" />

        {/* Truck Wheels */}
        <circle cx="16" cy="34" r="7" fill="#081B3B" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="16" cy="34" r="2.5" fill="#FFFFFF" />
        
        <circle cx="58" cy="34" r="7" fill="#081B3B" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="58" cy="34" r="2.5" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

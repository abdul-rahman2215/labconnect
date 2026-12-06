import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: number;
}

export function BrandMark({ variant = 'dark', size = 24 }: BrandMarkProps) {
  const strokeMain = variant === 'dark' ? '#FFFFFF' : '#111318';
  const nodeFill = variant === 'dark' ? '#111318' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Outer calibrated optical reticle frame */}
      <rect
        x="2"
        y="2"
        width="24"
        height="24"
        rx="2"
        stroke={strokeMain}
        strokeWidth="1.5"
        strokeOpacity="0.28"
      />
      {/* Precision crosshair ticks */}
      <line x1="14" y1="2" x2="14" y2="6" stroke={strokeMain} strokeWidth="1.5" />
      <line x1="14" y1="22" x2="14" y2="26" stroke={strokeMain} strokeWidth="1.5" />
      <line x1="2" y1="14" x2="6" y2="14" stroke={strokeMain} strokeWidth="1.5" />
      <line x1="22" y1="14" x2="26" y2="14" stroke={strokeMain} strokeWidth="1.5" />

      {/* Optical alignment ring */}
      <circle cx="14" cy="14" r="6" stroke="#00D4FF" strokeWidth="1.6" />

      {/* Connected scientific nodes */}
      <line x1="8.5" y1="19.5" x2="19.5" y2="8.5" stroke={strokeMain} strokeWidth="1.4" />
      <circle cx="8.5" cy="19.5" r="2.2" fill={nodeFill} stroke={strokeMain} strokeWidth="1.5" />
      <circle cx="19.5" cy="8.5" r="2.2" fill="#FF6B35" stroke={strokeMain} strokeWidth="1.2" />
    </svg>
  );
}

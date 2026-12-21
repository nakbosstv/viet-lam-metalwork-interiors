import React from 'react';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ tone = 'light', compact = false }) => {
  const strokeMain = tone === 'light' ? '#F8F8F7' : '#111111';
  const textMain = tone === 'light' ? 'text-[#F8F8F7]' : 'text-[#111111]';
  const subText = tone === 'light' ? 'text-white/45' : 'text-[#737373]';

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      {/* Crisp geometric precision steel-joint monogram */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 ease-editorial group-hover:scale-105"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="2"
          stroke={strokeMain}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        {/* Outer architectural V-joint */}
        <path
          d="M7 8.5L13.5 23.5L18.5 12.2"
          stroke={strokeMain}
          strokeWidth="1.9"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Precision interlocked L-beam in amber spark */}
        <path
          d="M17.5 8.5V23.5H25"
          stroke="#E86A28"
          strokeWidth="1.9"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Structural weld corner dot */}
        <rect x="23.5" y="7.5" width="2" height="2" fill="#E86A28" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans text-[14px] font-bold tracking-[0.16em] uppercase ${textMain}`}
        >
          VIET LAM
        </span>
        {!compact && (
          <span className={`font-mono-tabular text-[9px] tracking-[0.18em] uppercase mt-1 ${subText}`}>
            METALWORK · INTERIORS
          </span>
        )}
      </span>
    </span>
  );
};

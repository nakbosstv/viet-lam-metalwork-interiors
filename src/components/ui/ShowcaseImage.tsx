import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface ShowcaseImageProps {
  src: string;
  alt: string;
  code?: string;
  className?: string;
  imgClassName?: string;
  revealOnScroll?: boolean;
  delay?: number;
  priority?: boolean;
}

export const ShowcaseImage: React.FC<ShowcaseImageProps> = ({
  src,
  alt,
  code = 'VIET LAM',
  className = '',
  imgClassName = '',
  revealOnScroll = true,
  delay = 0,
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const content = failed ? (
    <div className="relative h-full w-full bg-[#111114] bg-cad-grid-dark flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(232,106,40,0.16),transparent_55%)]" />
      <svg
        width="56"
        height="56"
        viewBox="0 0 64 64"
        fill="none"
        className="mb-3 opacity-70"
        aria-hidden="true"
      >
        <rect x="6" y="6" width="52" height="52" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="6" y1="58" x2="58" y2="6" stroke="#E86A28" strokeWidth="1" strokeOpacity="0.6" />
        <path d="M18 18H46V46H18V18Z" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
        <circle cx="32" cy="32" r="5" stroke="#E86A28" strokeWidth="1.2" />
      </svg>
      <span className="font-mono-tabular text-[11px] tracking-[0.2em] uppercase text-white/70">
        {code}
      </span>
      <span className="mt-1.5 text-xs text-white/45 max-w-[220px] line-clamp-2">{alt}</span>
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${imgClassName}`}
    />
  );

  if (!revealOnScroll) {
    return <div className={`relative overflow-hidden bg-[#141418] ${className}`}>{content}</div>;
  }

  return (
    <motion.div
      className={`relative overflow-hidden bg-[#141418] ${className}`}
      initial={
        reducedMotion
          ? { opacity: 0, y: 12 }
          : { clipPath: 'inset(18% 0% 0% 0%)', opacity: 0.15 }
      }
      whileInView={
        reducedMotion
          ? { opacity: 1, y: 0 }
          : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
      }
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: reducedMotion ? 0.55 : 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {content}
    </motion.div>
  );
};

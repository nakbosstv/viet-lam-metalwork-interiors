import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface MaskedTextProps {
  lines: readonly string[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export const MaskedText: React.FC<MaskedTextProps> = ({
  lines,
  as = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.085,
  immediate = false,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  // Observe the un-transformed outer wrapper so IntersectionObserver ALWAYS triggers cleanly
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const shouldReveal = immediate || isInView;
  const Tag = as;

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <span
          key={`${line}-${index}`}
          className="block overflow-hidden pb-[0.1em] -mb-[0.1em]"
        >
          <motion.span
            className={`block will-change-transform ${lineClassName}`}
            initial={reducedMotion ? { opacity: 0, y: 12 } : { y: '105%', opacity: 0 }}
            animate={
              shouldReveal
                ? { y: '0%', opacity: 1 }
                : reducedMotion
                  ? { opacity: 0, y: 12 }
                  : { y: '105%', opacity: 0 }
            }
            transition={{
              duration: reducedMotion ? 0.5 : 0.85,
              delay: delay + index * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

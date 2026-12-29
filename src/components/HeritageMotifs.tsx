import React from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/AppContext';

export function KasavuDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#A3684F]/45 to-[#A3684F]" />
      <svg
        width="28"
        height="16"
        viewBox="0 0 28 16"
        fill="none"
        className="shrink-0 text-[#A3684F]"
      >
        <path
          d="M14 1L18 8L14 15L10 8L14 1Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <circle cx="4" cy="8" r="1.5" fill="currentColor" />
        <circle cx="24" cy="8" r="1.5" fill="currentColor" />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#A3684F]/45 to-[#A3684F]" />
    </div>
  );
}

/**
 * GPU-composited Gopuram / Hoysala temple-arch reveal container.
 * Uses transform & opacity (and subtle clipPath when motion is enabled),
 * instantly rendering with zero motion when reducedMotion is active.
 */
export function GopuramArchReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { reducedMotion } = useApp();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: 26,
        clipPath: 'inset(10% 4% 0% 4% round 28px 28px 0px 0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}

export function TempleArchCornerOrnament({
  className = '',
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 40"
      fill="none"
      className={`h-8 w-28 text-[#A3684F] ${className}`}
    >
      <path
        d="M4 36C18 36 28 22 42 14C52 8 56 4 60 2C64 4 68 8 78 14C92 22 102 36 116 36"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M22 36C34 32 46 20 60 12C74 20 86 32 98 36"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 4"
        opacity="0.7"
      />
      <circle cx="60" cy="7" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function BrassBellIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 3v2" />
      <path d="M7 10a5 5 0 0 1 10 0c0 4 2 6 2.5 7H4.5C5 16 7 14 7 10Z" />
      <path d="M9.5 17a2.5 2.5 0 0 0 5 0" />
    </svg>
  );
}

'use client';

import { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tilt?: boolean;
  cursorLabel?: string;
}

/**
 * Tactile 3D architectural card with cursor-tracked specular radial glow,
 * illuminated 1px border halo, and hardware-accelerated perspective tilt.
 */
export function SpotlightCard({
  children,
  className = '',
  style,
  tilt = true,
  cursorLabel,
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);

      if (tilt) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        el.style.transform = `perspective(1050px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg) translate3d(0, -6px, 0)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      el.style.transform = '';
    }
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      data-cursor={cursorLabel}
      className={`spotlight-card ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <div className="spotlight-border-glow" aria-hidden="true" />
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transform: 'translateZ(12px)',
        }}
      >
        {children}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';

/**
 * Contextual studio cursor (crisp 6px core dot + velocity-smoothed magnetic outer ring).
 * Morphs into a minimal architectural label lens when hovering elements with [data-cursor].
 * Stays hidden until first pointer movement inside viewport (zero corner artifacts).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let ringW = 30;
    let ringH = 30;
    let targetW = 30;
    let targetH = 30;
    let active = false;
    let rafId = 0;

    const interactiveSelector = 'a, button, input, select, textarea, [role="button"], .interactive, .btn, .spotlight-card, .nav-link';

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ringW += (targetW - ringW) * 0.22;
      ringH += (targetH - ringH) * 0.22;

      if (active) {
        dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
        ring.style.width = `${ringW.toFixed(1)}px`;
        ring.style.height = `${ringH.toFixed(1)}px`;
        ring.style.transform = `translate3d(${(ringX - ringW / 2).toFixed(1)}px, ${(ringY - ringH / 2).toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!active) {
        active = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.style.opacity = '1';
        ring.style.opacity = '0.85';
      }
    };

    const handleLeave = () => {
      active = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const handleOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const customLabel = cursorEl?.getAttribute('data-cursor');

      if (customLabel) {
        targetW = 74;
        targetH = 32;
        label.textContent = customLabel;
        label.style.opacity = '1';
        dot.style.opacity = '0';
        ring.style.borderRadius = '100px';
        ring.style.borderColor = 'rgba(167, 154, 240, 0.72)';
        ring.style.background = 'rgba(14, 16, 23, 0.88)';
        ring.style.backdropFilter = 'blur(8px)';
        return;
      }

      if (target?.closest(interactiveSelector)) {
        targetW = 48;
        targetH = 48;
        label.style.opacity = '0';
        dot.style.opacity = '1';
        ring.style.borderRadius = '50%';
        ring.style.borderColor = '#A79AF0';
        ring.style.background = 'rgba(139, 122, 232, 0.08)';
        ring.style.backdropFilter = 'none';
      }
    };

    const handleOut = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const related = (e as MouseEvent).relatedTarget as HTMLElement | null;
      if (related?.closest('[data-cursor]') || related?.closest(interactiveSelector)) return;

      if (target?.closest('[data-cursor]') || target?.closest(interactiveSelector)) {
        targetW = 30;
        targetH = 30;
        label.style.opacity = '0';
        if (active) dot.style.opacity = '1';
        ring.style.borderRadius = '50%';
        ring.style.borderColor = 'rgba(236, 235, 232, 0.38)';
        ring.style.background = 'transparent';
        ring.style.backdropFilter = 'none';
      }
    };

    rafId = requestAnimationFrame(loop);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseout', handleOut, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#ECEBE8',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: 0,
          willChange: 'transform',
          transition: 'opacity 0.18s ease',
        }}
      />
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: 30,
          height: 30,
          border: '1px solid rgba(236, 235, 232, 0.38)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: 0,
          willChange: 'transform, width, height',
          transition: 'opacity 0.2s ease, border-color 0.2s ease, background 0.2s ease, border-radius 0.2s ease',
        }}
      >
        <span
          ref={labelRef}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9.5,
            letterSpacing: '0.16em',
            color: '#ECEBE8',
            opacity: 0,
            transition: 'opacity 0.16s ease',
            userSelect: 'none',
          }}
        />
      </div>
    </>
  );
}

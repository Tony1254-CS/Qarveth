'use client';

import { useRef, useState } from 'react';
import { ArrowRight, RotateCw } from 'lucide-react';

interface FlipCard3DProps {
  eyebrow: string;
  title: string;
  watermark?: string;
  backSummary: string;
  backPoints?: string[];
  backTags?: string[];
  ctaLabel: string;
  onAction: () => void;
  minHeight?: string | number;
  cursorLabel?: string;
}

/**
 * Architectural 3D flip plate:
 * - Front face displays ONLY index eyebrow + compact crisp headline with generous negative space.
 * - Rotates 180deg along the Y-axis on cursor hover (desktop) or tap (touch devices)
 *   to unveil concise engineering details and CTA on the back face.
 */
export function FlipCard3D({
  eyebrow,
  title,
  watermark,
  backSummary,
  backPoints,
  backTags,
  ctaLabel,
  onAction,
  minHeight = 'clamp(280px, 35vh, 340px)',
  cursorLabel = 'FLIP',
}: FlipCard3DProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = shellRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const handleCardClick = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
      onAction();
    } else {
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div
      ref={shellRef}
      data-cursor={cursorLabel}
      className={`flip-card-shell${isFlipped ? ' is-flipped' : ''}`}
      style={{ minHeight }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-label={`${title} — inspect details`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onAction();
        }
      }}
    >
      <div className="flip-card-inner">
        {/* FRONT FACE: Ultra-clean Compact Headline Only */}
        <div className="flip-face flip-face-front">
          <div className="spotlight-border-glow" aria-hidden="true" />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  letterSpacing: '0.2em',
                  color: 'var(--color-iris-soft)',
                  textTransform: 'uppercase',
                }}
              >
                {eyebrow}
              </span>
              <span
                aria-hidden="true"
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  border: '1px solid var(--color-border-bright)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-fg-muted)',
                  flexShrink: 0,
                }}
              >
                <RotateCw size={11} />
              </span>
            </div>

            <div style={{ margin: 'auto 0' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontWeight: 500,
                  fontSize: 'clamp(17px, 1.45vw, 21px)',
                  lineHeight: 1.32,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-fg)',
                }}
              >
                {title}
              </h3>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                borderTop: '1px solid var(--color-border)',
                paddingTop: 12,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9.5,
                  letterSpacing: '0.18em',
                  color: 'var(--color-fg-subtle)',
                  textTransform: 'uppercase',
                }}
              >
                Hover to rotate
              </span>

              {watermark && (
                <span
                  aria-hidden="true"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: 24,
                    lineHeight: 0.9,
                    color: 'transparent',
                    WebkitTextStroke: '1px rgba(236, 235, 232, 0.16)',
                    userSelect: 'none',
                  }}
                >
                  {watermark}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* BACK FACE: 180° Rotated Engineering Spec */}
        <div className="flip-face flip-face-back">
          <div className="spotlight-border-glow" aria-hidden="true" />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  letterSpacing: '0.18em',
                  color: 'var(--color-champagne)',
                  textTransform: 'uppercase',
                  marginBottom: 8,
                }}
              >
                {eyebrow}
              </div>

              <p
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: 'var(--color-fg-silver)',
                  marginBottom: backPoints && backPoints.length > 0 ? 10 : 0,
                }}
              >
                {backSummary}
              </p>

              {backPoints && backPoints.length > 0 && (
                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                    paddingTop: 10,
                    borderTop: '1px solid var(--color-border)',
                  }}
                >
                  {backPoints.slice(0, 2).map((pt) => (
                    <li
                      key={pt}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: 12,
                        lineHeight: 1.4,
                        color: 'var(--color-fg-muted)',
                      }}
                    >
                      <span style={{ color: 'var(--color-iris-soft)', fontFamily: 'var(--font-mono)' }}>↳</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 8,
                paddingTop: 10,
                borderTop: '1px solid var(--color-border)',
              }}
            >
              {backTags && backTags.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {backTags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 9.5,
                        padding: '2px 7px',
                        borderRadius: 6,
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-fg-silver)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAction();
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: 'var(--color-iris-soft)',
                  padding: '4px 0',
                }}
              >
                <span>{ctaLabel}</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

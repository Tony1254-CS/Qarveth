'use client';

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  showTagline?: boolean;
}

/**
 * Crisp vector rendition of the official QARVETH folded-Q mark + wordmark
 * with the signature electric violet diagonal tail and violet A-triangle.
 */
export function BrandLogo({ size = 32, showWordmark = true, showTagline = false }: BrandLogoProps) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: Math.round(size * 0.36) }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0, filter: 'drop-shadow(0 4px 14px rgba(124, 58, 237, 0.25))' }}
      >
        <defs>
          <linearGradient id="qarveth-top" x1="30" y1="8" x2="86" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="qarveth-left" x1="8" y1="28" x2="36" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="qarveth-right" x1="68" y1="22" x2="90" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="55%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="qarveth-bottom" x1="16" y1="70" x2="66" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="qarveth-violet" x1="42" y1="54" x2="90" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="45%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#5B21B6" />
          </linearGradient>
        </defs>

        {/* Left Folded Facet */}
        <path d="M12 32C12 28 14 24 17 21L34 8L34 66L12 66V32Z" fill="url(#qarveth-left)" />
        {/* Top Folded Facet */}
        <path d="M30 8H74C79 8 83 11 85 16L88 28H34V8Z" fill="url(#qarveth-top)" />
        {/* Right Folded Facet */}
        <path d="M68 28H88V58C88 63 85 67 81 70L68 78V28Z" fill="url(#qarveth-right)" />
        {/* Bottom Folded Facet */}
        <path d="M12 66H68L56 86H26C19 86 12 79 12 72V66Z" fill="url(#qarveth-bottom)" />
        {/* Inner Obsidian Cutout */}
        <rect x="33" y="28" width="35" height="38" rx="2" fill="#040406" />
        {/* Signature Violet Diagonal Ribbon */}
        <path d="M41 53H63C66 53 68 55 70 58L90 88H68C64 88 61 86 58 82L41 53Z" fill="url(#qarveth-violet)" />
      </svg>

      {showWordmark && (
        <span style={{ display: 'inline-flex', flexDirection: 'column', lineHeight: 1 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: Math.max(13, Math.round(size * 0.45)),
              letterSpacing: '0.16em',
              color: '#F8FAFC',
              textTransform: 'uppercase',
            }}
          >
            Q
            <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 0.04em' }}>
              A
              <svg
                width="0.44em"
                height="0.38em"
                viewBox="0 0 14 12"
                style={{ position: 'absolute', bottom: '0.1em', left: '46%', transform: 'translateX(-50%)', pointerEvents: 'none' }}
                aria-hidden="true"
              >
                <polygon points="7,0 14,12 0,12" fill="#8B5CF6" />
              </svg>
            </span>
            RVETH
          </span>
          {showTagline && (
            <span
              className="serif-editorial"
              style={{
                fontSize: Math.max(11, Math.round(size * 0.34)),
                color: 'var(--color-fg-silver)',
                marginTop: 4,
              }}
            >
              Intelligence. Without Limits.
            </span>
          )}
        </span>
      )}
    </span>
  );
}

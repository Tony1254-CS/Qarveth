import { Mail, MapPin, Globe, ArrowUpRight } from 'lucide-react';
import { COMPANY_CONTACT } from '../data/firmData';

interface StudioContactInfoProps {
  gap?: number;
}

/** Displays QARVETH email, clickable studio address with Google Maps pill, and timezone. */
export function StudioContactInfo({ gap = 14 }: StudioContactInfoProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      <a
        href={`mailto:${COMPANY_CONTACT.email}`}
        className="footer-contact-link"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 12, color: 'var(--color-fg-silver)', fontSize: 15, width: 'fit-content' }}
      >
        <Mail size={16} style={{ color: 'var(--color-iris-soft)', flexShrink: 0 }} />
        <span>{COMPANY_CONTACT.email}</span>
      </a>

      <a
        href={COMPANY_CONTACT.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="location-link-block"
        style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 15, lineHeight: 1.5 }}
      >
        <MapPin size={16} style={{ color: 'var(--color-iris-soft)', flexShrink: 0, marginTop: 4 }} />
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
          <span className="location-address">{COMPANY_CONTACT.address}</span>
          <span className="location-map-pill">
            <span>View on Google Maps</span>
            <ArrowUpRight size={12} className="location-arrow" />
          </span>
        </span>
      </a>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--color-fg-muted)', fontSize: 15 }}>
        <Globe size={16} style={{ color: 'var(--color-iris-soft)', flexShrink: 0 }} />
        <span>{COMPANY_CONTACT.timezone}</span>
      </div>
    </div>
  );
}

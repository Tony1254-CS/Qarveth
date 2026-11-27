'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { SECURITY_COMMITMENTS, FAQ_ITEMS } from '../data/firmData';
import { SpotlightCard } from '../components/SpotlightCard';
import { useRouter } from '../router';

const ENGAGEMENT_MODELS = [
  {
    num: '01',
    title: 'Fixed-Scope Build',
    description:
      'Well-defined MVPs, client portals, or security remediations delivered against fixed milestones, acceptance criteria, and clear handover.',
    bestFor: 'New product launches & discrete engineering deliverables',
  },
  {
    num: '02',
    title: 'Dedicated Squad',
    description:
      'A senior engineering pod operating alongside your product leads for ongoing feature velocity, cloud reliability, and roadmap execution.',
    bestFor: 'Growing SaaS & enterprise teams scaling capacity',
  },
  {
    num: '03',
    title: 'Architecture & Security Advisory',
    description:
      'Focused technical audits, codebase modernization plans, AI feasibility reviews, and pre-launch security hardening.',
    bestFor: 'CTOs & founders validating critical decisions early',
  },
];

const STACK_ITEMS = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Go',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'Redis',
  'Kubernetes',
  'Docker',
  'Terraform',
  'AWS',
  'PyTorch',
  'Three.js',
];

const OVERLAP_REGIONS = [
  { city: 'Dhaka (HQ)', tz: 'Asia/Dhaka', offset: 'GMT+6', overlap: '09:00 – 19:00 Core Studio Hours' },
  { city: 'Singapore', tz: 'Asia/Singapore', offset: 'GMT+8', overlap: '11:00 – 19:00 (Full Day Overlap)' },
  { city: 'Dubai', tz: 'Asia/Dubai', offset: 'GMT+4', overlap: '09:00 – 17:00 (Full Day Overlap)' },
  { city: 'London', tz: 'Europe/London', offset: 'GMT+0', overlap: '09:00 – 13:00 (4h Live Sync)' },
];

export function AboutPage() {
  const { navigate } = useRouter();
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const next: Record<string, string> = {};
      OVERLAP_REGIONS.forEach((r) => {
        next[r.city] = new Intl.DateTimeFormat('en-GB', {
          timeZone: r.tz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);
      });
      setTimes(next);
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ paddingTop: 'clamp(112px, 14vh, 152px)' }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <span className="label">
            <span className="label-iris" style={{ marginRight: 10 }}>04</span>
            Studio &amp; Governance
          </span>
          <h1 className="display-xl" style={{ marginTop: 14, marginBottom: 16, maxWidth: 820 }}>
            Independent engineering,{' '}
            <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.12em' }}>
              without agency bloat.
            </span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 660, marginBottom: 48 }}>
            QARVETH is a founder-led software, AI, and security studio headquartered in Dhaka. We work in small, senior-led pods — never passing your architecture down to unvetted subcontracting tiers.
          </p>
        </motion.div>

        {/* Security & IP Commitments */}
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <ShieldCheck size={15} style={{ color: 'var(--color-iris-soft)' }} />
            <span className="label" style={{ fontSize: 10.5 }}>Security, IP &amp; Governance Baselines</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 18 }}>
            {SECURITY_COMMITMENTS.map((item) => (
              <SpotlightCard key={item.label} style={{ padding: 24 }} tilt={false}>
                <div className="label" style={{ fontSize: 9.5, marginBottom: 8 }}>{item.label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, color: 'var(--color-fg)', marginBottom: 8 }}>
                  {item.value}
                </div>
                <p className="body-sm">{item.detail}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Engagement Models */}
        <div style={{ marginBottom: 60 }}>
          <span className="label" style={{ fontSize: 10.5 }}>Commercial Structures</span>
          <h2 className="display-lg" style={{ marginTop: 10, marginBottom: 26 }}>Engagement models</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 20 }}>
            {ENGAGEMENT_MODELS.map((m) => (
              <SpotlightCard key={m.num} style={{ padding: '28px' }}>
                <span className="label label-iris" style={{ fontSize: 10, marginBottom: 12 }}>{m.num}</span>
                <h3 className="display-md" style={{ color: 'var(--color-fg)', marginBottom: 10 }}>{m.title}</h3>
                <p className="body-md" style={{ marginBottom: 16, flex: 1 }}>{m.description}</p>
                <div style={{ paddingTop: 14, borderTop: '1px solid var(--color-border)', fontSize: 12.5, color: 'var(--color-champagne)' }}>
                  Best for: {m.bestFor}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Live Global Overlap Visualizer */}
        <div style={{ marginBottom: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <Clock size={14} style={{ color: 'var(--color-iris-soft)' }} />
            <span className="label" style={{ fontSize: 10.5 }}>Live Timezone Overlap (Dhaka HQ · GMT+6)</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: 16 }}>
            {OVERLAP_REGIONS.map((region) => (
              <div key={region.city} className="card-glass" style={{ padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--color-fg)' }}>
                    {region.city}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--color-iris-soft)' }}>
                    {times[region.city] || '--:--'}
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-fg-subtle)', marginBottom: 8 }}>
                  {region.offset}
                </div>
                <div style={{ fontSize: 13, color: 'var(--color-fg-muted)' }}>{region.overlap}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Strip */}
        <div
          style={{
            marginBottom: 60,
            padding: '20px 0',
            borderTop: '1px solid var(--color-border)',
            borderBottom: '1px solid var(--color-border)',
            overflow: 'hidden',
            maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
          }}
          className="marquee-wrap"
        >
          <div className="marquee-track">
            {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 24,
                  paddingRight: 24,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--color-fg-muted)',
                }}
              >
                {item}
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--color-iris-soft)', opacity: 0.55 }} />
              </span>
            ))}
          </div>
        </div>

        {/* Compact FAQ */}
        <div className="two-col-asymmetric">
          <div>
            <span className="label">FAQ</span>
            <h2 className="display-md" style={{ marginTop: 10, color: 'var(--color-fg)' }}>Common questions</h2>
            <p className="body-md" style={{ marginTop: 10, marginBottom: 22 }}>
              Direct answers on engagements, IP ownership, and remote delivery.
            </p>
            <button onClick={() => navigate('/contact')} className="btn btn-primary btn-sheen">
              Start a Project <ArrowRight size={14} />
            </button>
          </div>
          <div style={{ borderTop: '1px solid var(--color-border)' }}>
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} style={{ padding: '18px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 16, color: 'var(--color-fg)', marginBottom: 6 }}>
                  {item.question}
                </div>
                <p className="body-sm" style={{ color: 'var(--color-fg-muted)' }}>{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, PenTool, Code, Rocket, ArrowRight } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { useRouter } from '../router';

const PHASES = [
  {
    num: '01',
    title: 'Discovery',
    subtitle: 'Clarity before code',
    description:
      'We map your operational constraints, user workflows, and technical risks — producing a clear scope and acceptance criteria before engineering begins.',
    deliverables: ['Requirements & workflow map', 'Technical feasibility review', 'Written scope & milestones'],
    icon: Search,
  },
  {
    num: '02',
    title: 'Architecture',
    subtitle: 'De-risk the core',
    description:
      'Data models, API contracts, cloud topology, and security boundaries are designed and validated upfront so scale never requires a rewrite.',
    deliverables: ['Architecture decision records', 'Schema & API specifications', 'Security & IAM threat model'],
    icon: PenTool,
  },
  {
    num: '03',
    title: 'Engineering',
    subtitle: 'Ship in focused cycles',
    description:
      'Iterative sprints with automated CI/CD, peer review, and live staging builds so you can inspect real progress every step of the way.',
    deliverables: ['Incremental staging releases', 'Automated test suites', 'Code review & documentation'],
    icon: Code,
  },
  {
    num: '04',
    title: 'Launch & Handover',
    subtitle: 'Built to be owned',
    description:
      'Clean production rollout with telemetry, runbooks, and full source ownership — plus optional retainer support as your product grows.',
    deliverables: ['Zero-downtime deployment', 'Monitoring & runbooks', '100% IP & repo handover'],
    icon: Rocket,
  },
];

export function Process() {
  const { navigate } = useRouter();
  const [activePhase, setActivePhase] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const headerParallax = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const current = PHASES[activePhase];
  const CurrentIcon = current.icon;

  return (
    <section id="process" ref={sectionRef} style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="wrap">
        <motion.div style={{ y: headerParallax, marginBottom: 'clamp(36px, 5vw, 58px)' }}>
          <span className="label">
            <span className="label-iris" style={{ marginRight: 10 }}>04</span>
            How We Build
          </span>
          <h2 className="display-lg" style={{ marginTop: 14, maxWidth: 660 }}>
            Four phases.{' '}
            <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.14em' }}>
              Zero guesswork.
            </span>
          </h2>
        </motion.div>

        <div className="process-stepper" style={{ marginBottom: 28 }}>
          <div
            className="process-line"
            style={{
              position: 'absolute',
              top: 22,
              left: '12.5%',
              right: '12.5%',
              height: 1,
              background: 'var(--color-border-bright)',
              zIndex: 0,
            }}
          />
          <div
            className="process-line"
            style={{
              position: 'absolute',
              top: 22,
              left: '12.5%',
              height: 1.5,
              background: 'linear-gradient(90deg, var(--color-champagne), var(--color-iris-soft))',
              zIndex: 1,
              width: `${(activePhase / (PHASES.length - 1)) * 75}%`,
              transition: 'width 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />

          {PHASES.map((phase, i) => {
            const active = activePhase === i;
            return (
              <button
                key={phase.num}
                onClick={() => setActivePhase(i)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 8,
                  padding: '4px 8px',
                  background: 'none',
                  color: active ? 'var(--color-fg)' : 'var(--color-fg-subtle)',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: active ? 'var(--color-bg-card)' : 'var(--color-bg)',
                    border: `1px solid ${active ? 'var(--color-iris-soft)' : 'var(--color-border-bright)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: active ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)',
                    transition: 'all 0.25s ease',
                    boxShadow: active ? '0 0 24px rgba(139, 122, 232, 0.22)' : 'none',
                  }}
                >
                  <phase.icon size={17} />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.14em', color: active ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)' }}>
                  {phase.num}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '13.5px', fontWeight: active ? 600 : 400 }}>
                  {phase.title}
                </span>
              </button>
            );
          })}
        </div>

        <SpotlightCard style={{ padding: 'clamp(26px, 3.5vw, 44px)' }} tilt={false}>
          <motion.div
            key={activePhase}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="two-col-responsive"
            style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.9fr', gap: 'var(--space-2xl)', alignItems: 'center' }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-iris-dim)',
                    border: '1px solid rgba(139, 122, 232, 0.26)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-iris-soft)',
                  }}
                >
                  <CurrentIcon size={20} />
                </div>
                <div>
                  <h3 className="display-md" style={{ color: 'var(--color-fg)' }}>
                    {current.title}
                  </h3>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-champagne)', letterSpacing: '0.08em' }}>
                    {current.subtitle}
                  </span>
                </div>
              </div>
              <p className="body-lg">{current.description}</p>
            </div>

            <div style={{ padding: '22px', borderRadius: 'var(--radius-lg)', background: 'rgba(10, 11, 15, 0.65)', border: '1px solid var(--color-border)' }}>
              <div className="label" style={{ fontSize: 10, marginBottom: 14 }}>
                Phase Outputs
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {current.deliverables.map((d) => (
                  <div key={d} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--color-iris-soft)', flexShrink: 0 }} />
                    <span style={{ fontSize: 14, color: 'var(--color-fg-silver)' }}>{d}</span>
                  </div>
                ))}
              </div>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 18, fontSize: 13, color: 'var(--color-iris-soft)' }}
              >
                Start with {current.title} <ArrowRight size={13} />
              </a>
            </div>
          </motion.div>
        </SpotlightCard>
      </div>
    </section>
  );
}

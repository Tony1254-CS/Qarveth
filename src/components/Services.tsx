'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Code, Brain, Shield, Globe, Palette, ArrowRight, Check } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

const DISCIPLINES = [
  {
    num: '01',
    id: 'software',
    title: 'Software Engineering',
    tagline: 'Maintainable platforms engineered for longevity.',
    description:
      'Full-stack web applications, SaaS architectures, mobile products, and clean APIs designed with strong typing, automated testing, and clear ownership.',
    icon: Code,
    deliverables: ['Custom Web & SaaS Platforms', 'API & Microservice Design', 'Cross-Platform Mobile Apps', 'Legacy Codebase Modernization'],
    principles: ['Written architecture decision records (ADRs)', 'Automated CI/CD & test coverage', 'Clean, documented handovers'],
  },
  {
    num: '02',
    id: 'ai',
    title: 'Applied AI Systems',
    tagline: 'Focused intelligence built around real workflows.',
    description:
      'Production LLM integrations, retrieval-augmented generation (RAG), workflow automation, and Bangla language tooling with evaluation guardrails built in.',
    icon: Brain,
    deliverables: ['Enterprise RAG & Knowledge Search', 'Task-Specific AI Agents', 'Bangla NLP & Voice Workflows', 'Evaluation & Guardrail Pipelines'],
    principles: ['Grounded outputs with source citations', 'Latency & token-cost observability', 'Human-in-the-loop fallbacks'],
  },
  {
    num: '03',
    id: 'security',
    title: 'Cybersecurity',
    tagline: 'Offensive verification paired with defensive engineering.',
    description:
      'Authorized security assessments, secure architecture reviews, and pipeline hardening so vulnerabilities are resolved before production exposure.',
    icon: Shield,
    deliverables: ['Web & API Penetration Testing', 'Secure Source Code Audits', 'Cloud IAM & Network Hardening', 'DevSecOps Pipeline Controls'],
    principles: ['Always under written authorization & scope', 'OWASP & least-privilege baselines', 'Actionable remediation playbooks'],
  },
  {
    num: '04',
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    tagline: 'Predictable scale with clear cost visibility.',
    description:
      'Cloud-native architecture, container orchestration, and infrastructure-as-code across AWS, GCP, and Azure — built to recover cleanly.',
    icon: Globe,
    deliverables: ['Cloud Architecture & Migration', 'Terraform Infrastructure as Code', 'Kubernetes & Container Ops', 'Logging, Metrics & Alerting'],
    principles: ['Reproducible environments from Git', 'FinOps & spend visibility', 'Zero-downtime deployment pipelines'],
  },
  {
    num: '05',
    id: 'design',
    title: 'Product & Brand Design',
    tagline: 'Restrained interfaces where clarity leads.',
    description:
      'Product UX, scalable design systems, motion choreography, and interactive 3D web experiences crafted to elevate trust and conversion.',
    icon: Palette,
    deliverables: ['Product UI / UX Architecture', 'Tokenized Design Systems', 'Interactive WebGL & Motion', 'Rapid Interactive Prototypes'],
    principles: ['WCAG accessible contrast & focus', 'Cohesive typography & visual restraint', '60fps GPU-friendly interactions'],
  },
];

export function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const headerParallax = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const current = DISCIPLINES[activeIdx];
  const CurrentIcon = current.icon;

  return (
    <section id="services" ref={sectionRef} style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="wrap">
        <motion.div style={{ y: headerParallax, marginBottom: 'clamp(40px, 6vw, 68px)' }}>
          <span className="label">
            <span className="label-iris" style={{ marginRight: 10 }}>01</span>
            Capabilities
          </span>
          <h2 className="display-lg" style={{ marginTop: 14, maxWidth: 680 }}>
            Focused disciplines.{' '}
            <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.14em' }}>
              Engineered end-to-end.
            </span>
          </h2>
        </motion.div>

        {/* Interactive Split Showcase — Spacious & Clean */}
        <div className="two-col-asymmetric">
          {/* Left: Interactive Discipline Index */}
          <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--color-border)' }}>
            {DISCIPLINES.map((item, idx) => {
              const active = activeIdx === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '22px 12px',
                    borderBottom: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    background: active ? 'rgba(255, 255, 255, 0.025)' : 'transparent',
                    transition: 'background 0.25s ease, padding-left 0.25s ease',
                    paddingLeft: active ? 20 : 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        color: active ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)',
                        transition: 'color 0.25s',
                      }}
                    >
                      {item.num}
                    </span>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: active ? 600 : 500,
                          fontSize: 'clamp(17px, 1.8vw, 21px)',
                          color: active ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                          transition: 'color 0.25s',
                        }}
                      >
                        {item.title}
                      </div>
                      <div style={{ fontSize: 13.5, color: 'var(--color-fg-subtle)', marginTop: 3 }}>{item.tagline}</div>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    style={{
                      color: active ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)',
                      opacity: active ? 1 : 0.35,
                      transform: active ? 'translateX(0)' : 'translateX(-4px)',
                      transition: 'all 0.25s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Live Interactive Specular Spotlight Panel */}
          <SpotlightCard style={{ padding: 'clamp(26px, 3.5vw, 44px)', minHeight: 420 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: 28 }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--color-iris-dim)',
                        border: '1px solid rgba(139, 122, 232, 0.28)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-iris-soft)',
                      }}
                    >
                      <CurrentIcon size={21} />
                    </div>
                    <span className="label" style={{ fontSize: 10 }}>
                      Discipline {current.num} / 05
                    </span>
                  </div>

                  <h3 className="display-md" style={{ color: 'var(--color-fg)', marginBottom: 12 }}>
                    {current.title}
                  </h3>
                  <p className="body-lg" style={{ marginBottom: 28 }}>
                    {current.description}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 24 }}>
                    <div>
                      <div className="label" style={{ fontSize: 10, marginBottom: 12, color: 'var(--color-champagne)' }}>
                        Core Scope
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
                        {current.deliverables.map((d) => (
                          <li key={d} style={{ fontSize: 14, color: 'var(--color-fg-silver)', display: 'flex', alignItems: 'center', gap: 9 }}>
                            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--color-iris-soft)', flexShrink: 0 }} />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="label" style={{ fontSize: 10, marginBottom: 12 }}>
                        Standards
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
                        {current.principles.map((p) => (
                          <li key={p} style={{ fontSize: 14, color: 'var(--color-fg-muted)', display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                            <Check size={14} style={{ color: 'var(--color-iris-soft)', marginTop: 3, flexShrink: 0 }} />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: 20, borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <span style={{ fontSize: 13, color: 'var(--color-fg-subtle)' }}>
                    Scoped cleanly with written milestones.
                  </span>
                  <a href="#contact" className="btn btn-secondary" style={{ padding: '10px 18px', fontSize: 13 }}>
                    Discuss {current.title.split(' ')[0]}
                    <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

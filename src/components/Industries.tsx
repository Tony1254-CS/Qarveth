'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, HeartPulse, Shield, ShoppingBag, Truck, Leaf, Scale, Factory, Zap } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

const INDUSTRIES = [
  {
    id: 'finance',
    title: 'Financial Services',
    description: 'Payment rails, real-time fraud engines, lending cores, and PCI-DSS compliant fintech infrastructure.',
    icon: Shield,
    metrics: ['500K+ daily txns', '<100ms p99', 'PCI-DSS L1'],
    caseStudies: ['BNPL Credit Core', 'Fraud Engine', 'Digital Banking'],
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'Hospital information systems, clinical FHIR meshes, and encrypted telemedicine platforms.',
    icon: HeartPulse,
    metrics: ['50+ hospitals', '2M+ records', 'HIPAA / FHIR'],
    caseStudies: ['Clinical FHIR Mesh', 'Pharmacy Chain', 'Telemedicine'],
  },
  {
    id: 'retail',
    title: 'Retail & Commerce',
    description: 'Multi-vendor marketplaces, inventory locking, recommendation models, and omnichannel checkout.',
    icon: ShoppingBag,
    metrics: ['10K+ vendors', '1M+ orders/mo', '99.95% SLA'],
    caseStudies: ['Omnichannel Core', 'Dynamic Pricing', 'Unified OMS'],
  },
  {
    id: 'logistics',
    title: 'Logistics & Supply Chain',
    description: 'Route optimization solvers, fleet telemetry, cold-chain sensors, and last-mile orchestration.',
    icon: Truck,
    metrics: ['500+ vehicles', '30% faster routes', '95% ETA accuracy'],
    caseStudies: ['Route AI', 'Cold Chain IoT', 'Cross-border Ops'],
  },
  {
    id: 'education',
    title: 'Education & EdTech',
    description: 'High-concurrency assessment engines, LMS platforms, and Bangla-first AI learning systems.',
    icon: GraduationCap,
    metrics: ['2M+ learners', '99.9% exam SLA', 'Multi-tenant'],
    caseStudies: ['National LMS', 'Adaptive Exams', 'Bangla OCR'],
  },
  {
    id: 'legal',
    title: 'Legal & Compliance',
    description: 'Contract intelligence, bilingual case-law search, and automated regulatory tracking.',
    icon: Scale,
    metrics: ['1M+ docs indexed', '90% faster review', 'Bilingual AI'],
    caseStudies: ['Contract AI', 'Regulatory Tracker', 'Case Search'],
  },
  {
    id: 'agriculture',
    title: 'Agriculture & AgriTech',
    description: 'Precision farming, supply-chain traceability, satellite + IoT fusion, and Bangla mobile tools.',
    icon: Leaf,
    metrics: ['100K+ hectares', 'Bangla mobile UI', 'Satellite + IoT'],
    caseStudies: ['Crop Health', 'Traceability', 'Farmer Advisory'],
  },
  {
    id: 'manufacturing',
    title: 'Industry 4.0',
    description: 'Predictive maintenance, automated visual quality inspection, digital twins, and OEE telemetry.',
    icon: Factory,
    metrics: ['40% less downtime', 'Live OEE', 'Edge + Cloud'],
    caseStudies: ['Predictive Maint.', 'Visual QC', 'Digital Twin'],
  },
];

export function Industries() {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgNumberY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const visibleIndustries = showAll ? INDUSTRIES : INDUSTRIES.slice(0, 6);

  return (
    <section id="industries" ref={sectionRef}>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '4%',
          top: 48,
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 'clamp(90px, 16vw, 220px)',
          lineHeight: 0.85,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(139, 92, 246, 0.1)',
          pointerEvents: 'none',
          userSelect: 'none',
          y: bgNumberY,
        }}
      >
        04
      </motion.div>

      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">
            <span style={{ marginRight: 8, opacity: 0.65 }}>04</span>
            Industry Sectors
          </span>
          <h2 className="display-lg" style={{ marginTop: 'var(--space-md)', marginBottom: 'var(--space-sm)' }}>
            Built around <span className="serif-editorial text-gradient" style={{ fontSize: '1.12em' }}>how you operate.</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '540px' }}>
            One uncompromising engineering bar, calibrated to the compliance and latency realities of each vertical.
          </p>
        </motion.div>

        <div className="industries-grid" style={{ marginTop: 'var(--space-3xl)' }}>
          {visibleIndustries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.05 }}
              style={{ height: '100%' }}
            >
              <SpotlightCard style={{ padding: 'var(--space-xl)', height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                  <div
                    data-icon-box
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 'var(--radius-md)',
                      background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(255, 255, 255, 0.03))',
                      border: '1px solid rgba(168, 85, 247, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#C084FC',
                      flexShrink: 0,
                      transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                    }}
                  >
                    <industry.icon size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '18px', lineHeight: 1.25, color: '#FFFFFF' }}>
                      {industry.title}
                    </h3>
                    <span className="label" style={{ fontSize: '9px', color: 'var(--color-fg-subtle)' }}>
                      Sector Practice
                    </span>
                  </div>
                </div>

                <p className="body-md" style={{ marginBottom: 'var(--space-lg)', flex: 1 }}>
                  {industry.description}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '10px', marginBottom: 'var(--space-lg)' }}>
                  {industry.metrics.map((metric, i) => (
                    <div key={i}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '15px', color: '#E2E8F0', lineHeight: 1.2 }}>
                        {metric.split(' ')[0]}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--color-fg-subtle)', marginTop: 2 }}>
                        {metric.split(' ').slice(1).join(' ')}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ paddingTop: 'var(--space-md)', borderTop: '1px solid var(--color-border)', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {industry.caseStudies.map((study) => (
                    <span
                      key={study}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.05em',
                        padding: '4px 10px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-fg-muted)',
                      }}
                    >
                      {study}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        <div style={{ marginTop: 'var(--space-2xl)', display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap', alignItems: 'center' }}>
          <button onClick={() => setShowAll((prev) => !prev)} className="btn btn-secondary mag">
            {showAll ? 'Show Core 6 Sectors' : `View All ${INDUSTRIES.length} Sectors`}
            <Zap size={14} />
          </button>
          <a href="#work" className="btn btn-ghost mag">
            See Selected Work →
          </a>
        </div>
      </div>
    </section>
  );
}

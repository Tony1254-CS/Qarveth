'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

const GithubIcon = ({ size = 15 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const PROJECTS = [
  {
    id: 'bnpl-platform',
    title: 'BNPL Credit Core',
    category: 'Finance',
    description: 'High-throughput Buy Now Pay Later engine with sub-100ms credit scoring, merchant settlement ledger, and PCI-DSS controls.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tags: ['React', 'NestJS', 'PostgreSQL', 'Kubernetes'],
    metrics: ['500K+ users', '99.9% SLA', '<100ms p95'],
    links: { caseStudy: '#contact', github: null, live: null },
    featured: true,
  },
  {
    id: 'bangla-voice-ai',
    title: 'Bangla Voice AI',
    category: 'Applied AI',
    description: 'Low-latency Bangla speech-to-text and synthesis inference pipeline serving enterprise contact centers across 10+ regional dialects.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    tags: ['PyTorch', 'FastAPI', 'ONNX', 'Kubernetes'],
    metrics: ['95% accuracy', '<200ms latency', '10+ dialects'],
    links: { caseStudy: '#contact', github: '#', live: '#' },
    featured: true,
  },
  {
    id: 'health-record-system',
    title: 'Clinical FHIR Mesh',
    category: 'Healthcare',
    description: 'Interoperable hospital EHR fabric with FHIR R4 normalization, clinician portal, and encrypted telemedicine streams.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    tags: ['Next.js', 'NestJS', 'FHIR', 'AWS'],
    metrics: ['50+ hospitals', '2M+ records', 'HIPAA ready'],
    links: { caseStudy: '#contact', github: null, live: null },
    featured: false,
  },
  {
    id: 'ecommerce-platform',
    title: 'Omnichannel Commerce',
    category: 'Retail',
    description: 'Distributed marketplace architecture with real-time inventory locking, dynamic pricing, and multi-currency checkout.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    tags: ['React Native', 'Go', 'Redis', 'Elasticsearch'],
    metrics: ['10K+ vendors', '1M+ orders/mo', '99.95% SLA'],
    links: { caseStudy: '#contact', github: '#', live: '#' },
    featured: true,
  },
  {
    id: 'logistics-optimizer',
    title: 'Route Optimization AI',
    category: 'Logistics',
    description: 'Dynamic last-mile dispatch solver incorporating live telemetry, vehicle capacity, and delivery time windows.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    tags: ['Python', 'OR-Tools', 'Kubernetes', 'Grafana'],
    metrics: ['30% cost cut', '99.2% on-time', '500+ fleet'],
    links: { caseStudy: '#contact', github: '#', live: null },
    featured: false,
  },
  {
    id: 'gov-cyber-audit',
    title: 'Critical Infra Hardening',
    category: 'Cybersecurity',
    description: 'Authorized penetration testing, zero-trust network segmentation, and ISO 27001 remediation for public infrastructure.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    tags: ['Pentesting', 'ISO 27001', 'NIST', 'Zero Trust'],
    metrics: ['0 criticals', '100% patched', 'Audit passed'],
    links: { caseStudy: '#contact', github: null, live: null },
    featured: false,
  },
];

export function Work() {
  const [filter, setFilter] = useState<string>('All');
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgNumberY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];
  const filteredProjects = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" ref={sectionRef}>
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
        02
      </motion.div>

      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">
            <span style={{ marginRight: 8, opacity: 0.65 }}>02</span>
            Selected Work
          </span>
          <h2 className="display-lg" style={{ marginTop: 'var(--space-md)', marginBottom: 'var(--space-sm)' }}>
            Systems shipped <span className="serif-editorial text-gradient" style={{ fontSize: '1.12em' }}>at scale.</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '540px' }}>
            A curated view of platforms we&apos;ve architected and hardened. Most enterprise engagements operate under strict NDA.
          </p>
        </motion.div>

        {/* Filters */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginTop: 'var(--space-xl)',
          }}
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 500,
                  fontSize: '10.5px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '9px 15px',
                  borderRadius: 'var(--radius-pill)',
                  border: `1px solid ${active ? '#A855F7' : 'var(--color-border-bright)'}`,
                  background: active
                    ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(168, 85, 247, 0.12))'
                    : 'rgba(255,255,255,0.02)',
                  color: active ? '#FFFFFF' : 'var(--color-fg-muted)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="projects-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ marginTop: 'var(--space-2xl)' }}
          >
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{ height: '100%' }}
    >
      <SpotlightCard style={{ height: '100%' }}>
        {/* Image with monochrome violet grading */}
        <div style={{ position: 'relative', height: 205, overflow: 'hidden' }}>
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'grayscale(45%) contrast(1.08) brightness(0.85)',
              transition: 'transform 0.5s var(--ease-smooth), filter 0.5s ease',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(124, 58, 237, 0.12) 0%, rgba(4, 4, 6, 0.94) 100%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 1 }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: 500,
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                padding: '5px 11px',
                borderRadius: 'var(--radius-pill)',
                background: 'rgba(4, 4, 6, 0.85)',
                border: '1px solid rgba(168, 85, 247, 0.38)',
                color: '#DDD6FE',
              }}
            >
              {project.category}
            </span>
          </div>

          {project.featured && (
            <div style={{ position: 'absolute', top: 14, right: 14, zIndex: 1 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  fontSize: '10px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '5px 11px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--gradient-primary)',
                  color: '#FFFFFF',
                }}
              >
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: 'var(--space-lg)', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  padding: '4px 9px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-fg-muted)',
                  fontSize: '10px',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '19px', lineHeight: 1.25, color: '#FFFFFF', marginBottom: 8 }}>
            {project.title}
          </h3>

          <p className="body-sm" style={{ marginBottom: 'var(--space-lg)', flex: 1, color: 'var(--color-fg-muted)' }}>
            {project.description}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 12,
              paddingTop: 'var(--space-md)',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            {project.metrics.map((metric, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '14px', color: '#E2E8F0' }}>
                  {metric.split(' ')[0]}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--color-fg-subtle)' }}>
                  {metric.split(' ').slice(1).join(' ')}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            }}
          >
            <a
              href={project.links.caseStudy}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10.5px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#C084FC',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              Architecture Brief
              <ArrowRight size={13} />
            </a>

            <div style={{ display: 'flex', gap: 8 }}>
              {project.links.live && (
                <a
                  href={project.links.live}
                  aria-label={`${project.title} live preview`}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: '1px solid var(--color-border-bright)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-fg-muted)',
                  }}
                >
                  <ExternalLink size={13} />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  aria-label={`${project.title} repository`}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    border: '1px solid var(--color-border-bright)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-fg-muted)',
                  }}
                >
                  <GithubIcon size={13} />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

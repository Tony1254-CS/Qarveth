'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Server, Cloud, Cpu, Smartphone, TestTube, Globe, Layers, Shield, Zap, Box } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

const TECH_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & WebGL',
    icon: Layers,
    items: [
      { name: 'React 19', role: 'UI Runtime', level: 'Core' },
      { name: 'Next.js', role: 'SSR / Edge', level: 'Core' },
      { name: 'TypeScript', role: 'Type Safety', level: 'Core' },
      { name: 'Tailwind CSS', role: 'Design Tokens', level: 'Core' },
      { name: 'Three.js / R3F', role: 'Real-time 3D', level: 'Specialized' },
      { name: 'Framer Motion', role: 'Choreography', level: 'Core' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    icon: Server,
    items: [
      { name: 'Node.js / NestJS', role: 'API Services', level: 'Core' },
      { name: 'Go', role: 'High Throughput', level: 'Core' },
      { name: 'Python / FastAPI', role: 'AI & Data APIs', level: 'Core' },
      { name: 'PostgreSQL', role: 'Primary Store', level: 'Core' },
      { name: 'Redis', role: 'Caching & Queues', level: 'Core' },
      { name: 'gRPC / GraphQL', role: 'Contracts', level: 'Specialized' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Intelligence',
    icon: Cpu,
    items: [
      { name: 'PyTorch', role: 'Model Training', level: 'Core' },
      { name: 'RAG Pipelines', role: 'Enterprise Search', level: 'Core' },
      { name: 'Multi-Agent Systems', role: 'Orchestration', level: 'Core' },
      { name: 'Bangla NLP / ASR', role: 'Regional AI', level: 'Flagship' },
      { name: 'ONNX / TensorRT', role: 'Low-Latency Edge', level: 'Specialized' },
      { name: 'MLOps Guardrails', role: 'Evaluation', level: 'Core' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Platform',
    icon: Cloud,
    items: [
      { name: 'AWS / GCP / Azure', role: 'Multi-Cloud', level: 'Core' },
      { name: 'Kubernetes', role: 'Orchestration', level: 'Core' },
      { name: 'Terraform', role: 'Infra as Code', level: 'Core' },
      { name: 'Docker', role: 'Containers', level: 'Core' },
      { name: 'GitHub Actions', role: 'CI / CD', level: 'Core' },
      { name: 'Prometheus / Grafana', role: 'Observability', level: 'Core' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    icon: Smartphone,
    items: [
      { name: 'React Native', role: 'Cross-Platform', level: 'Core' },
      { name: 'Flutter', role: 'Cross-Platform', level: 'Core' },
      { name: 'SwiftUI', role: 'Native iOS', level: 'Specialized' },
      { name: 'Kotlin Compose', role: 'Native Android', level: 'Specialized' },
    ],
  },
  {
    id: 'testing',
    title: 'Security & QA',
    icon: TestTube,
    items: [
      { name: 'Vitest / Playwright', role: 'E2E & Unit', level: 'Core' },
      { name: 'k6 Load Testing', role: 'Stress & SLA', level: 'Core' },
      { name: 'OWASP Hardening', role: 'AppSec', level: 'Core' },
      { name: 'ISO 27001 / SOC 2', role: 'Compliance', level: 'Specialized' },
    ],
  },
];

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>('frontend');
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgNumberY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const currentGroup = TECH_CATEGORIES.find((c) => c.id === activeCategory) || TECH_CATEGORIES[0];

  return (
    <section id="tech" ref={sectionRef}>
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
        05
      </motion.div>

      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="label">
            <span style={{ marginRight: 8, opacity: 0.65 }}>05</span>
            Technology Stack
          </span>
          <h2 className="display-lg" style={{ marginTop: 'var(--space-md)', marginBottom: 'var(--space-sm)' }}>
            Precision <span className="serif-editorial text-gradient" style={{ fontSize: '1.12em' }}>arsenal.</span>
          </h2>
          <p className="body-lg" style={{ maxWidth: '540px' }}>
            Battle-tested tools selected for throughput, maintainability, and zero vendor lock-in.
          </p>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 'var(--space-xl)' }}>
          {TECH_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 500,
                  fontSize: '10.5px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-pill)',
                  border: `1px solid ${active ? '#A855F7' : 'var(--color-border-bright)'}`,
                  background: active
                    ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(168, 85, 247, 0.12))'
                    : 'rgba(255, 255, 255, 0.02)',
                  color: active ? '#FFFFFF' : 'var(--color-fg-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={13} />
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Clean Architectural Matrix */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
              gap: 'var(--space-md)',
              marginTop: 'var(--space-2xl)',
            }}
          >
            {currentGroup.items.map((tech) => (
              <SpotlightCard key={tech.name} style={{ padding: '20px' }} tilt={false}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '9.5px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: tech.level === 'Flagship' ? '#C084FC' : 'var(--color-fg-subtle)',
                    }}
                  >
                    {tech.level}
                  </span>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: tech.level === 'Flagship' ? '#A855F7' : 'rgba(226, 232, 240, 0.4)' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '16px', color: '#FFFFFF', marginBottom: 4 }}>
                  {tech.name}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--color-fg-muted)' }}>{tech.role}</div>
              </SpotlightCard>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Key Enterprise Metrics */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 'var(--space-lg)',
            marginTop: 'var(--space-3xl)',
            paddingTop: 'var(--space-2xl)',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <StatCard value="50+" label="Systems Shipped" icon={Box} />
          <StatCard value="12+" label="Sectors Served" icon={Globe} />
          <StatCard value="99.9%" label="Production Uptime" icon={Zap} />
          <StatCard value="98%" label="Client Retention" icon={Shield} />
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, label, icon: Icon }: { value: string; label: string; icon: React.ComponentType<{ size?: number }> }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 'var(--radius-md)',
          background: 'rgba(124, 58, 237, 0.14)',
          border: '1px solid rgba(168, 85, 247, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 12px',
          color: '#C084FC',
        }}
      >
        <Icon size={20} />
      </div>
      <div className="display-md text-gradient-silver" style={{ fontFamily: 'var(--font-display)' }}>
        {value}
      </div>
      <div style={{ fontSize: '13px', color: 'var(--color-fg-subtle)', marginTop: 4 }}>{label}</div>
    </div>
  );
}

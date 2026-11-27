'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

const ENGAGEMENT_MODELS = [
  {
    num: '01',
    title: 'Project Build',
    description: 'A defined scope, transparent milestones, and dedicated engineering to take a product or internal platform from concept to production.',
  },
  {
    num: '02',
    title: 'Engineering Retainer',
    description: 'Ongoing senior engineering capacity for feature iteration, cloud reliability, security updates, and technical governance.',
  },
  {
    num: '03',
    title: 'Architecture Advisory',
    description: 'Focused codebase audits, system design reviews, and AI feasibility guidance before you commit major resources.',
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

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const headerParallax = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section id="about" ref={sectionRef} style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="wrap">
        <motion.div style={{ y: headerParallax, marginBottom: 'clamp(40px, 6vw, 64px)' }}>
          <span className="label">
            <span className="label-iris" style={{ marginRight: 10 }}>03</span>
            Studio &amp; Engagement
          </span>
          <h2 className="display-lg" style={{ marginTop: 14, maxWidth: 740 }}>
            Independent engineering,{' '}
            <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.14em' }}>
              without agency bloat.
            </span>
          </h2>
          <p className="body-lg" style={{ maxWidth: 620, marginTop: 14 }}>
            QARVETH is an independently owned technology studio in Dhaka. We partner directly with founders and product teams — serving Bangladesh first and working internationally where there is strong alignment.
          </p>
        </motion.div>

        {/* Honest Engagement Models */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
            gap: 'var(--space-lg)',
          }}
        >
          {ENGAGEMENT_MODELS.map((model, i) => (
            <motion.div
              key={model.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              style={{ height: '100%' }}
            >
              <SpotlightCard style={{ padding: 'clamp(24px, 3vw, 34px)', height: '100%' }}>
                <span className="label label-iris" style={{ fontSize: 10, marginBottom: 14 }}>
                  {model.num}
                </span>
                <h3 className="display-md" style={{ color: 'var(--color-fg)', marginBottom: 10 }}>
                  {model.title}
                </h3>
                <p className="body-md" style={{ flex: 1 }}>
                  {model.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Sleek Kinetic Technology Ribbon */}
        <div
          style={{
            marginTop: 'clamp(48px, 6vw, 72px)',
            padding: '22px 0',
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

        {/* Calm Studio Callout */}
        <div
          style={{
            marginTop: 'clamp(36px, 5vw, 56px)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <p className="body-md" style={{ maxWidth: 520 }}>
            Every line of code, design system, and infrastructure configuration you commission belongs 100% to your organization.
          </p>
          <a href="#contact" className="btn btn-secondary mag">
            Start a Conversation
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

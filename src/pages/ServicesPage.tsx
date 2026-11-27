'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Shield, Clock, Users } from 'lucide-react';
import { SERVICE_PRACTICES, REFERENCE_BLUEPRINTS } from '../data/firmData';
import { SpotlightCard } from '../components/SpotlightCard';
import { useRouter } from '../router';

export function ServicesPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const activePractice = slug ? SERVICE_PRACTICES.find((p) => p.slug === slug) : undefined;

  if (activePractice) {
    return (
      <section style={{ paddingTop: 'clamp(112px, 14vh, 152px)' }}>
        <div className="wrap">
          <button
            onClick={() => navigate('/services')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--color-fg-muted)',
              marginBottom: 28,
            }}
          >
            <ArrowLeft size={14} /> All Engineering Practices
          </button>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <span className="label label-iris">Practice {activePractice.num}</span>
            <h1 className="display-xl" style={{ marginTop: 12, marginBottom: 18 }}>
              {activePractice.title}
            </h1>
            <p className="body-lg" style={{ maxWidth: 720, marginBottom: 42 }}>
              {activePractice.overview}
            </p>
          </motion.div>

          {/* Meta Bar */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 44 }}>
            <div className="card-glass" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-iris-soft)', marginBottom: 6 }}>
                <Clock size={14} />
                <span className="label" style={{ fontSize: 10 }}>Typical Cadence</span>
              </div>
              <div style={{ fontSize: 15, color: 'var(--color-fg)' }}>{activePractice.typicalTimeline}</div>
            </div>
            <div className="card-glass" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-iris-soft)', marginBottom: 6 }}>
                <Users size={14} />
                <span className="label" style={{ fontSize: 10 }}>Best Suited For</span>
              </div>
              <div style={{ fontSize: 14.5, color: 'var(--color-fg-silver)' }}>{activePractice.idealFor}</div>
            </div>
          </div>

          <div className="two-col-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 36 }}>
            <SpotlightCard style={{ padding: 'clamp(24px, 3vw, 34px)' }} tilt={false}>
              <div className="label" style={{ fontSize: 10, marginBottom: 16, color: 'var(--color-champagne)' }}>
                What You Receive (Deliverables)
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {activePractice.deliverables.map((d) => (
                  <li key={d} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 15, color: 'var(--color-fg-silver)' }}>
                    <Check size={16} style={{ color: 'var(--color-iris-soft)', marginTop: 3, flexShrink: 0 }} />
                    {d}
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard style={{ padding: 'clamp(24px, 3vw, 34px)' }} tilt={false}>
              <div className="label" style={{ fontSize: 10, marginBottom: 16 }}>
                Engineering &amp; Security Standards
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
                {activePractice.standards.map((s) => (
                  <li key={s} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, color: 'var(--color-fg-muted)' }}>
                    <Shield size={15} style={{ color: 'var(--color-iris-soft)', marginTop: 3, flexShrink: 0 }} />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="label" style={{ fontSize: 10, marginBottom: 10 }}>Compliance Baselines</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {activePractice.compliance.map((c) => (
                  <span
                    key={c}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10.5,
                      padding: '5px 11px',
                      borderRadius: 'var(--radius-pill)',
                      background: 'var(--color-iris-dim)',
                      border: '1px solid rgba(139, 122, 232, 0.25)',
                      color: 'var(--color-fg-silver)',
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>

          <SpotlightCard style={{ padding: 'clamp(24px, 3vw, 34px)', marginBottom: 40 }} tilt={false}>
            <div className="label" style={{ fontSize: 10, marginBottom: 14 }}>Core Tooling &amp; Stack</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {activePractice.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11.5,
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-pill)',
                    border: '1px solid var(--color-border-bright)',
                    color: 'var(--color-fg)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </SpotlightCard>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <button onClick={() => navigate('/solutions')} className="btn btn-secondary">
              Inspect Related Architecture Blueprints
            </button>
            <button onClick={() => navigate('/contact')} className="btn btn-primary btn-sheen">
              Scope {activePractice.shortTitle} Project
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ paddingTop: 'clamp(112px, 14vh, 152px)' }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <span className="label">
            <span className="label-iris" style={{ marginRight: 10 }}>01</span>
            Services Hub
          </span>
          <h1 className="display-xl" style={{ marginTop: 14, marginBottom: 16, maxWidth: 780 }}>
            Disciplined software &amp; AI{' '}
            <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.12em' }}>
              engineering practices.
            </span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 620, marginBottom: 48 }}>
            Select any practice to inspect full deliverables, compliance baselines, technology stack, and engagement timelines.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gap: 22, marginBottom: 56 }}>
          {SERVICE_PRACTICES.map((practice) => (
            <SpotlightCard
              key={practice.slug}
              style={{ padding: 'clamp(24px, 3vw, 36px)', cursor: 'pointer' }}
              onClick={() => navigate(`/services/${practice.slug}`)}
            >
              <div className="two-col-responsive" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 28, alignItems: 'center' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <span className="label label-iris" style={{ fontSize: 10.5 }}>{practice.num}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-fg-subtle)' }}>
                      {practice.typicalTimeline}
                    </span>
                  </div>
                  <h2 className="display-md" style={{ color: 'var(--color-fg)', marginBottom: 10 }}>
                    {practice.title}
                  </h2>
                  <p className="body-md" style={{ marginBottom: 18 }}>
                    {practice.summary}
                  </p>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: 'var(--color-iris-soft)' }}>
                    View full practice specification <ArrowRight size={14} />
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {practice.stack.slice(0, 6).map((t) => (
                      <span
                        key={t}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10.5,
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-pill)',
                          border: '1px solid var(--color-border)',
                          color: 'var(--color-fg-muted)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--color-fg-subtle)' }}>
                    <strong style={{ color: 'var(--color-fg-silver)', fontWeight: 500 }}>Ideal for:</strong> {practice.idealFor}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="card-glass" style={{ padding: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="label" style={{ fontSize: 10 }}>Reference Topologies</div>
            <div style={{ fontSize: 16, color: 'var(--color-fg)', marginTop: 4 }}>
              Explore {REFERENCE_BLUEPRINTS.length} production-grade system blueprints used across these practices.
            </div>
          </div>
          <button onClick={() => navigate('/solutions')} className="btn btn-primary btn-sheen">
            Open Architecture Blueprints <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

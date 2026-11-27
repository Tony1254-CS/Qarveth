'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ENGINEERING_INSIGHTS } from '../data/firmData';
import { SpotlightCard } from '../components/SpotlightCard';
import { useRouter } from '../router';

const CATEGORIES = ['All', 'Applied AI', 'Security', 'Architecture', 'Infrastructure'] as const;

export function InsightsPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');

  const article = slug ? ENGINEERING_INSIGHTS.find((a) => a.slug === slug) : undefined;

  if (article) {
    return (
      <section style={{ paddingTop: 'clamp(112px, 14vh, 152px)' }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <button
            onClick={() => navigate('/insights')}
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
            <ArrowLeft size={14} /> All Engineering Notes
          </button>

          <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
              <span className="label label-iris">{article.category}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-fg-subtle)' }}>
                {article.date} · {article.readTime}
              </span>
            </div>

            <h1 className="display-lg" style={{ marginBottom: 18, color: 'var(--color-fg)' }}>
              {article.title}
            </h1>
            <p className="body-lg" style={{ marginBottom: 34 }}>
              {article.excerpt}
            </p>

            <SpotlightCard style={{ padding: 24, marginBottom: 40 }} tilt={false}>
              <div className="label" style={{ fontSize: 10, color: 'var(--color-champagne)', marginBottom: 12 }}>
                Key Engineering Takeaways
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {article.takeaways.map((t) => (
                  <li key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14.5, color: 'var(--color-fg-silver)' }}>
                    <Check size={15} style={{ color: 'var(--color-iris-soft)', marginTop: 3, flexShrink: 0 }} />
                    {t}
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {article.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="display-md" style={{ color: 'var(--color-fg)', marginBottom: 12 }}>
                    {sec.heading}
                  </h2>
                  <p className="body-lg" style={{ color: 'var(--color-fg-muted)' }}>
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>

          <div style={{ marginTop: 52, paddingTop: 28, borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
            <button onClick={() => navigate('/insights')} className="btn btn-secondary">
              Browse More Notes
            </button>
            <button onClick={() => navigate('/contact')} className="btn btn-primary btn-sheen">
              Discuss This Architecture <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  const visibleArticles =
    filter === 'All' ? ENGINEERING_INSIGHTS : ENGINEERING_INSIGHTS.filter((a) => a.category === filter);

  return (
    <section style={{ paddingTop: 'clamp(112px, 14vh, 152px)' }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <span className="label">
            <span className="label-iris" style={{ marginRight: 10 }}>03</span>
            Engineering Journal
          </span>
          <h1 className="display-xl" style={{ marginTop: 14, marginBottom: 16, maxWidth: 780 }}>
            Practical notes on{' '}
            <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.12em' }}>
              building resilient systems.
            </span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 620, marginBottom: 32 }}>
            Architectural write-ups on grounded AI, database-enforced multi-tenancy, security pipelines, and cloud discipline.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 34 }}>
          {CATEGORIES.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '9px 15px',
                  borderRadius: 'var(--radius-pill)',
                  border: `1px solid ${active ? 'var(--color-iris-soft)' : 'var(--color-border-bright)'}`,
                  background: active ? 'var(--color-iris-dim)' : 'transparent',
                  color: active ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                }}
              >
                {c}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 22 }}>
          {visibleArticles.map((art) => (
            <SpotlightCard
              key={art.slug}
              style={{ padding: 'clamp(24px, 3vw, 34px)', cursor: 'pointer' }}
              onClick={() => navigate(`/insights/${art.slug}`)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <span className="label label-iris" style={{ fontSize: 10 }}>{art.category}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-fg-subtle)' }}>{art.readTime}</span>
              </div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, lineHeight: 1.32, color: 'var(--color-fg)', marginBottom: 12 }}>
                {art.title}
              </h2>
              <p className="body-md" style={{ marginBottom: 22, flex: 1 }}>
                {art.excerpt}
              </p>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: 'var(--color-iris-soft)' }}>
                Read full note <ArrowRight size={14} />
              </span>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { REFERENCE_BLUEPRINTS } from '../data/firmData';
import { SpotlightCard } from '../components/SpotlightCard';
import { useRouter } from '../router';

const DOMAINS = ['All', 'Enterprise AI', 'SaaS Platforms', 'Security & Compliance', 'Cloud Native'] as const;

export function SolutionsPage() {
  const { navigate } = useRouter();
  const [domainFilter, setDomainFilter] = useState<(typeof DOMAINS)[number]>('All');
  const [selectedBpId, setSelectedBpId] = useState(REFERENCE_BLUEPRINTS[0].id);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0);

  const filtered =
    domainFilter === 'All'
      ? REFERENCE_BLUEPRINTS
      : REFERENCE_BLUEPRINTS.filter((b) => b.domain === domainFilter);

  const activeBp = REFERENCE_BLUEPRINTS.find((b) => b.id === selectedBpId) || filtered[0] || REFERENCE_BLUEPRINTS[0];
  const activeLayer = activeBp.layers[selectedLayerIdx] || activeBp.layers[0];

  return (
    <section style={{ paddingTop: 'clamp(112px, 14vh, 152px)' }}>
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <span className="label">
            <span className="label-iris" style={{ marginRight: 10 }}>02</span>
            Reference Architectures
          </span>
          <h1 className="display-xl" style={{ marginTop: 14, marginBottom: 16, maxWidth: 820 }}>
            Interactive system{' '}
            <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.12em' }}>
              blueprints.
            </span>
          </h1>
          <p className="body-lg" style={{ maxWidth: 660, marginBottom: 32 }}>
            Honest technical transparency: click any architecture blueprint and traverse its layers to inspect how QARVETH isolates data, prevents failure modes, and instruments telemetry.
          </p>
        </motion.div>

        {/* Domain Filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
          {DOMAINS.map((d) => {
            const active = domainFilter === d;
            return (
              <button
                key={d}
                onClick={() => {
                  setDomainFilter(d);
                  const firstMatch = d === 'All' ? REFERENCE_BLUEPRINTS[0] : REFERENCE_BLUEPRINTS.find((b) => b.domain === d);
                  if (firstMatch) {
                    setSelectedBpId(firstMatch.id);
                    setSelectedLayerIdx(0);
                  }
                }}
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
                {d}
              </button>
            );
          })}
        </div>

        {/* Blueprint Selector Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 16, marginBottom: 36 }}>
          {filtered.map((bp) => {
            const active = bp.id === activeBp.id;
            return (
              <button
                key={bp.id}
                onClick={() => {
                  setSelectedBpId(bp.id);
                  setSelectedLayerIdx(0);
                }}
                style={{
                  textAlign: 'left',
                  padding: 20,
                  borderRadius: 'var(--radius-lg)',
                  background: active ? 'rgba(139, 122, 232, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                  border: `1px solid ${active ? 'var(--color-iris-soft)' : 'var(--color-border)'}`,
                  transition: 'all 0.2s ease',
                }}
              >
                <div className="label" style={{ fontSize: 9.5, color: active ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)', marginBottom: 6 }}>
                  {bp.num} · {bp.domain}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--color-fg)', lineHeight: 1.3 }}>
                  {bp.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Layer Topology Explorer */}
        <SpotlightCard style={{ padding: 'clamp(24px, 3.5vw, 44px)' }} tilt={false}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
            <div>
              <span className="label label-iris" style={{ fontSize: 10 }}>{activeBp.num} · Interactive Topology</span>
              <h2 className="display-md" style={{ marginTop: 8, color: 'var(--color-fg)' }}>{activeBp.title}</h2>
              <p className="body-md" style={{ marginTop: 6, maxWidth: 640 }}>{activeBp.problemSolved}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {activeBp.stack.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10.5,
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-pill)',
                    border: '1px solid var(--color-border-bright)',
                    color: 'var(--color-fg-silver)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="two-col-asymmetric">
            {/* Layer Pipeline Selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activeBp.layers.map((layer, idx) => {
                const selected = idx === selectedLayerIdx;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setSelectedLayerIdx(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '16px 18px',
                      borderRadius: 'var(--radius-md)',
                      background: selected ? 'rgba(139, 122, 232, 0.14)' : 'rgba(10, 11, 15, 0.55)',
                      border: `1px solid ${selected ? 'var(--color-iris-soft)' : 'var(--color-border)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Layers size={15} style={{ color: selected ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)', flexShrink: 0 }} />
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: selected ? 600 : 400, color: 'var(--color-fg)' }}>
                        {layer.name}
                      </span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--color-fg-subtle)' }}>
                      {selected ? 'Active' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Layer Inspection */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeBp.id}-${activeLayer.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{
                  padding: '26px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'rgba(10, 11, 15, 0.72)',
                  border: '1px solid var(--color-border-bright)',
                }}
              >
                <div className="label" style={{ fontSize: 10, color: 'var(--color-champagne)', marginBottom: 8 }}>
                  Layer Specification
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 600, color: 'var(--color-fg)', marginBottom: 10 }}>
                  {activeLayer.name}
                </h3>
                <p className="body-md" style={{ marginBottom: 22 }}>{activeLayer.role}</p>

                <div className="label" style={{ fontSize: 10, marginBottom: 10 }}>Components</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
                  {activeLayer.components.map((comp) => (
                    <span
                      key={comp}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        padding: '5px 12px',
                        borderRadius: 'var(--radius-pill)',
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-fg-silver)',
                      }}
                    >
                      {comp}
                    </span>
                  ))}
                </div>

                <div style={{ padding: 14, borderRadius: 'var(--radius-md)', background: 'var(--color-iris-dim)', border: '1px solid rgba(139, 122, 232, 0.25)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <ShieldCheck size={16} style={{ color: 'var(--color-iris-soft)', marginTop: 2, flexShrink: 0 }} />
                  <div style={{ fontSize: 13.5, color: 'var(--color-fg)' }}>
                    <strong>Architectural Guarantee:</strong> {activeLayer.guarantee}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              {activeBp.securityControls.map((ctrl) => (
                <span key={ctrl} style={{ fontSize: 12.5, color: 'var(--color-fg-muted)' }}>
                  • {ctrl}
                </span>
              ))}
            </div>
            <button onClick={() => navigate('/contact')} className="btn btn-primary btn-sheen" style={{ padding: '11px 20px', fontSize: 13 }}>
              Adapt This Blueprint <ArrowRight size={14} />
            </button>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}

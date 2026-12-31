'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Globe, ArrowRight, ArrowUpRight, Check, Loader2, Shield } from 'lucide-react';
import { SpotlightCard } from '../components/SpotlightCard';
import { COMPANY_CONTACT, submitProjectBrief } from '../data/firmData';

const SERVICES = [
  'Software Engineering',
  'Applied AI',
  'Cybersecurity',
  'Cloud & Infrastructure',
  'Product & Brand Design',
];

const STAGES = ['Greenfield Build', 'System Modernization', 'Security / Architecture Audit', 'Dedicated Squad'];
const COMPLIANCE = ['Standard OWASP', 'ISO 27001 Readiness', 'SOC 2 Controls', 'HIPAA / PCI-DSS'];

export function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set(['Software Engineering']));
  const [stage, setStage] = useState(STAGES[0]);
  const [compliance, setCompliance] = useState(COMPLIANCE[0]);
  const [timeline, setTimeline] = useState('Starting within 2–4 weeks');
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const needs = Array.from(selectedServices).join(', ') || '—';
  const brief = `QARVETH · Project Scope Brief
Contact: ${formData.name || '—'} (${formData.email || '—'})
Organization: ${formData.company || '—'}
Stage: ${stage}
Capabilities: ${needs}
Compliance Target: ${compliance}
Timeline: ${timeline}
Context: ${formData.message || '—'}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setStatus('submitting');
    setErrorMessage('');
    try {
      await submitProjectBrief({
        name: formData.name,
        email: formData.email,
        organization: formData.company || '—',
        stage,
        scope: needs,
        compliance,
        timeline,
        message: formData.message,
        brief,
        subject: `New QARVETH Project Scope Brief from ${formData.name}`,
      });
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Could not deliver the brief automatically.'
      );
    }
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section style={{ paddingTop: 'clamp(112px, 14vh, 152px)' }}>
      <div className="wrap">
        <div className="two-col-asymmetric">
          <div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
              <span className="label">
                <span className="label-iris" style={{ marginRight: 10 }}>05</span>
                Scope &amp; Inquiry
              </span>
              <h1 className="display-xl" style={{ marginTop: 14, marginBottom: 16 }}>
                Estimate{' '}
                <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.12em' }}>
                  your build.
                </span>
              </h1>
              <p className="body-lg" style={{ maxWidth: 430, marginBottom: 32 }}>
                Configure your project parameters to generate a structured technical brief. We reply within 24 hours — with a mutual NDA ready prior to discovery.
              </p>
            </motion.div>

            <div className="card-glass" style={{ padding: 22, marginBottom: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-iris-soft)', marginBottom: 8 }}>
                <Shield size={15} />
                <span className="label" style={{ fontSize: 10 }}>What Happens Next</span>
              </div>
              <ol style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, color: 'var(--color-fg-muted)' }}>
                <li>We review your brief directly with a principal architect.</li>
                <li>If needed, we execute a mutual NDA before inspecting repos or specs.</li>
                <li>You receive a clear architectural approach, milestone plan, and timeline.</li>
              </ol>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <a href={`mailto:${COMPANY_CONTACT.email}`} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--color-fg-silver)', fontSize: 15 }}>
                <Mail size={16} style={{ color: 'var(--color-iris-soft)', flexShrink: 0 }} />
                {COMPANY_CONTACT.email}
              </a>
              <a
                href={COMPANY_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'flex-start', gap: 12, color: 'var(--color-fg-muted)', fontSize: 15, lineHeight: 1.5 }}
              >
                <MapPin size={16} style={{ color: 'var(--color-iris-soft)', flexShrink: 0, marginTop: 3 }} />
                <span>
                  {COMPANY_CONTACT.address}{' '}
                  <ArrowUpRight size={14} style={{ display: 'inline', verticalAlign: 'middle', color: 'var(--color-iris-soft)' }} />
                </span>
              </a>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--color-fg-muted)', fontSize: 15 }}>
                <Globe size={16} style={{ color: 'var(--color-iris-soft)', flexShrink: 0 }} />
                {COMPANY_CONTACT.timezone}
              </div>
            </div>
          </div>

          <SpotlightCard style={{ padding: 'clamp(24px, 3.5vw, 42px)' }} tilt={false}>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 22 }}>
              <div className="two-col-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="label" style={{ fontSize: 10 }}>Name *</span>
                  <input
                    type="text"
                    required
                    className="input"
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your name"
                  />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="label" style={{ fontSize: 10 }}>Work Email *</span>
                  <input
                    type="email"
                    required
                    className="input"
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@company.com"
                  />
                </label>
              </div>

              <label style={{ display: 'grid', gap: 6 }}>
                <span className="label" style={{ fontSize: 10 }}>Organization / Product</span>
                <input
                  type="text"
                  className="input"
                  value={formData.company}
                  onChange={(e) => setFormData((p) => ({ ...p, company: e.target.value }))}
                  placeholder="Company or venture name (optional)"
                />
              </label>

              <div style={{ display: 'grid', gap: 10 }}>
                <span className="label" style={{ fontSize: 10 }}>01 · Engagement Stage</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {STAGES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStage(s)}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10.5,
                        padding: '8px 13px',
                        borderRadius: 'var(--radius-pill)',
                        border: `1px solid ${stage === s ? 'var(--color-iris-soft)' : 'var(--color-border-bright)'}`,
                        background: stage === s ? 'var(--color-iris-dim)' : 'transparent',
                        color: stage === s ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <span className="label" style={{ fontSize: 10 }}>02 · Disciplines Required</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {SERVICES.map((service) => {
                    const selected = selectedServices.has(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() =>
                          setSelectedServices((prev) => {
                            const next = new Set(prev);
                            if (next.has(service)) next.delete(service);
                            else next.add(service);
                            return next;
                          })
                        }
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10.5,
                          padding: '8px 13px',
                          borderRadius: 'var(--radius-pill)',
                          border: `1px solid ${selected ? 'var(--color-iris-soft)' : 'var(--color-border-bright)'}`,
                          background: selected ? 'var(--color-iris-dim)' : 'transparent',
                          color: selected ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                        }}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="two-col-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="label" style={{ fontSize: 10 }}>03 · Security / Compliance</span>
                  <select
                    className="input"
                    value={compliance}
                    onChange={(e) => setCompliance(e.target.value)}
                    style={{ cursor: 'pointer', backgroundColor: '#11131B' }}
                  >
                    {COMPLIANCE.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="label" style={{ fontSize: 10 }}>04 · Target Timeline</span>
                  <select
                    className="input"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    style={{ cursor: 'pointer', backgroundColor: '#11131B' }}
                  >
                    <option value="Starting within 2–4 weeks">Starting within 2–4 weeks</option>
                    <option value="Within 1 to 3 months">Within 1 to 3 months</option>
                    <option value="Exploratory / Planning">Exploratory / Planning</option>
                  </select>
                </label>
              </div>

              <label style={{ display: 'grid', gap: 6 }}>
                <span className="label" style={{ fontSize: 10 }}>05 · Technical Context</span>
                <textarea
                  rows={3}
                  className="input"
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  style={{ resize: 'none', minHeight: 74 }}
                  placeholder="Key workflows, users, integrations, or technical constraints..."
                />
              </label>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  lineHeight: 1.65,
                  color: 'var(--color-fg-muted)',
                  border: '1px dashed var(--color-border-bright)',
                  borderRadius: 'var(--radius-md)',
                  padding: 14,
                  whiteSpace: 'pre-wrap',
                  background: 'rgba(10, 11, 15, 0.55)',
                }}
              >
                {brief}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button
                  type="submit"
                  className="btn btn-primary btn-sheen mag"
                  disabled={status === 'submitting' || !formData.name || !formData.email}
                  style={{ opacity: status === 'submitting' || !formData.name || !formData.email ? 0.5 : 1 }}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={15} className="spin" />
                      Sending Brief...
                    </>
                  ) : status === 'success' ? (
                    <>
                      <Check size={15} />
                      Brief Sent
                    </>
                  ) : (
                    <>
                      Submit Project Brief
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
                <button type="button" className="btn btn-secondary mag" onClick={copyBrief}>
                  {copied ? 'Copied Brief!' : 'Copy Brief'}
                </button>
              </div>
            </form>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    marginTop: 20,
                    padding: 16,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-iris-dim)',
                    border: '1px solid rgba(139, 122, 232, 0.3)',
                    fontSize: 14,
                    color: 'var(--color-fg)',
                  }}
                >
                  Your project brief has been sent to{' '}
                  <a href={`mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent('QARVETH Project Brief')}&body=${encodeURIComponent(brief)}`} style={{ textDecoration: 'underline', color: 'var(--color-iris-soft)' }}>
                    {COMPANY_CONTACT.email}
                  </a>
                  . We will review it and reply within 24 hours.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  style={{
                    marginTop: 20,
                    padding: 16,
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(239, 68, 68, 0.12)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    fontSize: 14,
                    color: 'var(--color-fg)',
                  }}
                >
                  {errorMessage || 'Could not send automatically.'} Click <strong>Copy Brief</strong> or send directly to{' '}
                  <a href={`mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent('QARVETH Project Brief')}&body=${encodeURIComponent(brief)}`} style={{ textDecoration: 'underline', color: 'var(--color-iris-soft)' }}>
                    {COMPANY_CONTACT.email}
                  </a>
                  .
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

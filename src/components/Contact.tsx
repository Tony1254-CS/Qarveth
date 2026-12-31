'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Globe, ArrowRight, ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { COMPANY_CONTACT, submitProjectBrief } from '../data/firmData';

const SERVICES = [
  'Software Engineering',
  'Applied AI',
  'Cybersecurity',
  'Cloud & Infrastructure',
  'Product & Brand Design',
];

export function Contact() {
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());
  const [timeline, setTimeline] = useState('Starting soon');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const needs = Array.from(selectedServices).join(', ') || '—';
  const brief = `Project Brief\nName: ${formData.name || '—'}\nEmail: ${formData.email || '—'}\nScope: ${needs}\nTimeline: ${timeline}\nNotes: ${formData.message || '—'}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setStatus('submitting');
    setErrorMessage('');
    try {
      await submitProjectBrief({
        name: formData.name,
        email: formData.email,
        scope: needs,
        timeline,
        message: formData.message,
        brief,
        subject: `New QARVETH Project Brief from ${formData.name}`,
      });
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setFormData({ name: '', email: '', message: '' });
        setSelectedServices(new Set());
        setTimeline('Starting soon');
      }, 3000);
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to send brief automatically.'
      );
      setTimeout(() => setStatus('idle'), 5000);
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
    <section id="contact" style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="wrap">
        <div className="two-col-asymmetric">
          <div>
            <span className="label">
              <span className="label-iris" style={{ marginRight: 10 }}>05</span>
              Start a Project
            </span>
            <h2 className="display-lg" style={{ marginTop: 14, marginBottom: 14 }}>
              Let&apos;s build{' '}
              <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.14em' }}>
                what&apos;s next.
              </span>
            </h2>
            <p className="body-lg" style={{ maxWidth: 420, marginBottom: 36 }}>
              Share what you&apos;re planning. We respond with a grounded technical perspective — never an automated sales pitch.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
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
              <div className="two-col-responsive" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="label" style={{ fontSize: 10 }}>Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    className="input"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                  />
                </label>

                <label style={{ display: 'grid', gap: 6 }}>
                  <span className="label" style={{ fontSize: 10 }}>Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    className="input"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                  />
                </label>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <span className="label" style={{ fontSize: 10 }}>Capabilities Needed</span>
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
                          fontSize: '10.5px',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          padding: '8px 13px',
                          borderRadius: 'var(--radius-pill)',
                          border: `1px solid ${selected ? 'var(--color-iris-soft)' : 'var(--color-border-bright)'}`,
                          background: selected ? 'var(--color-iris-dim)' : 'transparent',
                          color: selected ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label style={{ display: 'grid', gap: 6 }}>
                <span className="label" style={{ fontSize: 10 }}>Timeline</span>
                <select
                  name="when"
                  className="input"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  style={{ cursor: 'pointer', backgroundColor: '#11131B' }}
                >
                  <option value="Starting soon">Starting soon</option>
                  <option value="Within 1 to 3 months">Within 1 to 3 months</option>
                  <option value="Exploring options">Exploring options</option>
                </select>
              </label>

              <label style={{ display: 'grid', gap: 6 }}>
                <span className="label" style={{ fontSize: 10 }}>Project Context</span>
                <textarea
                  name="msg"
                  rows={3}
                  className="input"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  style={{ resize: 'none', minHeight: 70 }}
                  placeholder="Briefly describe what you're building..."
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
                {status === 'success' ? `✓ Brief sent to ${COMPANY_CONTACT.email}.` : brief}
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
                      Sending...
                    </>
                  ) : status === 'success' ? (
                    <>
                      <Check size={15} />
                      Sent
                    </>
                  ) : (
                    <>
                      Send brief
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
                <button type="button" className="btn btn-secondary mag" onClick={copyBrief}>
                  {copied ? 'Copied!' : 'Copy brief'}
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
                  Thank you — your brief has been sent to{' '}
                  <a href={`mailto:${COMPANY_CONTACT.email}`} style={{ textDecoration: 'underline', color: 'var(--color-iris-soft)' }}>
                    {COMPANY_CONTACT.email}
                  </a>
                  .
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
                  {errorMessage || 'Could not send automatically.'} Feel free to copy the brief or email{' '}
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

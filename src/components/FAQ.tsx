'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'What kinds of projects does QARVETH take on?',
    answer:
      'We build custom web platforms, SaaS products, mobile apps, applied AI workflows (such as RAG knowledge systems and automation), cloud infrastructure, and authorized security assessments.',
  },
  {
    question: 'How do we get started on a project?',
    answer:
      'Send a short brief below. We review your requirements, schedule a focused discovery call, and return a clear scope, architecture plan, and milestone timeline.',
  },
  {
    question: 'Who owns the source code and intellectual property?',
    answer:
      'You retain 100% ownership of all code, designs, models, and documentation created for your engagement. We are happy to sign a mutual NDA prior to technical discovery.',
  },
  {
    question: 'Do you work only in Bangladesh or internationally too?',
    answer:
      'We are based in Dhaka (GMT+6) and serve organizations in Bangladesh first, while taking on select remote engagements internationally in English.',
  },
  {
    question: 'Can you audit or modernize an existing codebase?',
    answer:
      'Yes. Through an Architecture Advisory engagement, we inspect your existing repositories, security posture, and deployment pipeline, then provide a practical remediation or modernization roadmap.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" style={{ borderTop: '1px solid var(--color-border)' }}>
      <div className="wrap">
        <div className="two-col-asymmetric">
          <div>
            <span className="label">
              <span className="label-iris" style={{ marginRight: 10 }}>04</span>
              FAQ
            </span>
            <h2 className="display-lg" style={{ marginTop: 14, marginBottom: 14 }}>
              Direct{' '}
              <span className="serif-editorial" style={{ color: 'var(--color-champagne)', fontSize: '1.14em' }}>
                answers.
              </span>
            </h2>
            <p className="body-md" style={{ maxWidth: 380 }}>
              Key details on ownership, engagement structure, and how we collaborate.
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)' }}>
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={item.question} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                      padding: '22px 0',
                      background: 'none',
                      color: isOpen ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                      textAlign: 'left',
                      transition: 'color 0.2s',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(15px, 1.5vw, 17.5px)', lineHeight: 1.4 }}>
                      {item.question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        color: isOpen ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)',
                        flexShrink: 0,
                      }}
                    >
                      <ChevronDown size={17} />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p style={{ paddingBottom: '22px', fontSize: '14.5px', lineHeight: 1.7, color: 'var(--color-fg-muted)' }}>
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

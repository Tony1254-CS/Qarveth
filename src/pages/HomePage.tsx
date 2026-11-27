'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { Hero } from '../components/Hero';
import { Process } from '../components/Process';
import { FlipCard3D } from '../components/FlipCard3D';
import { useRouter } from '../router';
import {
  ENGINEERING_INSIGHTS,
  REFERENCE_BLUEPRINTS,
  SECURITY_COMMITMENTS,
  SERVICE_PRACTICES,
} from '../data/firmData';

gsap.registerPlugin(ScrollTrigger);

const THESIS_TEXT =
  'Software systems engineered to endure real load — built clean-room and owned completely by you.';

const THESIS_WORDS = THESIS_TEXT.split(' ');

const STUDIO_STANCE = [
  { num: '01', text: 'Clean-Room IP Ownership' },
  { num: '02', text: 'Zero-Fluff Architecture' },
  { num: '03', text: 'Direct Principal Engineering' },
];

const RIBBON_ITEMS = [
  'CLEAN-ROOM IP OWNERSHIP',
  'ZERO-TRUST ARCHITECTURE',
  'DETERMINISTIC AI PIPELINES',
  'CLOUD-NATIVE TOPOLOGIES',
  'OBSERVABLE SYSTEMS',
];

export function HomePage() {
  const { navigate } = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const thesisRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const runwayRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const practiceNumRef = useRef<HTMLSpanElement>(null);
  const blueprintsRef = useRef<HTMLElement>(null);
  const notesRef = useRef<HTMLElement>(null);

  const [activeBlueprint, setActiveBlueprint] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // 1. Word-by-word scroll-scrubbed editorial thesis illumination
      if (thesisRef.current) {
        const words = thesisRef.current.querySelectorAll<HTMLElement>('.thesis-word');
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0.14 },
            {
              opacity: 1,
              stagger: 0.055,
              ease: 'none',
              scrollTrigger: {
                trigger: thesisRef.current,
                start: 'top 76%',
                end: 'bottom 58%',
                scrub: 0.6,
              },
            }
          );
        }
      }

      // 2. Multi-layer background watermark & crosshair parallax
      const parallaxEls = rootRef.current?.querySelectorAll<HTMLElement>('[data-parallax]');
      parallaxEls?.forEach((el) => {
        const deltaY = Number(el.dataset.parallax || -70);
        gsap.to(el, {
          y: deltaY,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      });

      const spinCrosshairs = rootRef.current?.querySelectorAll<HTMLElement>('[data-spin-crosshair]');
      spinCrosshairs?.forEach((el) => {
        gsap.to(el, {
          rotation: 135,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // 3. Scroll-velocity reactive studio ribbon marquee
      if (marqueeTrackRef.current) {
        const marqueeTween = gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 28,
          ease: 'none',
        });

        ScrollTrigger.create({
          onUpdate: (self) => {
            const vel = Math.abs(self.getVelocity());
            const boost = gsap.utils.clamp(1, 3.6, 1 + vel / 550);
            marqueeTween.timeScale(self.direction >= 0 ? boost : -boost);
          },
        });
      }

      // 4. Desktop-only (> 1024px) pinned horizontal capabilities runway with velocity skew
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        const section = runwayRef.current;
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (section && viewport && track) {
          const cards = track.querySelectorAll<HTMLElement>('.horizontal-panel');
          const setSkew = gsap.quickTo(cards, 'skewX', { duration: 0.35, ease: 'power2.out' });
          const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${Math.max(480, getDistance())}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 1,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${Math.max(0.05, self.progress)})`;
                }
                const idx = Math.min(
                  SERVICE_PRACTICES.length - 1,
                  Math.floor(self.progress * SERVICE_PRACTICES.length)
                );
                if (practiceNumRef.current) {
                  practiceNumRef.current.textContent = `0${idx + 1}`;
                }

                const skew = gsap.utils.clamp(-2.8, 2.8, self.getVelocity() / -520);
                setSkew(skew);
              },
              onScrubComplete: () => {
                setSkew(0);
              },
            },
          });
        }

        // Balanced row parallax on 2x2 Engineering Notes grid
        if (notesRef.current) {
          const noteCards = notesRef.current.querySelectorAll<HTMLElement>('.note-parallax-card');
          noteCards.forEach((card, i) => {
            const offset = i < 2 ? -12 : 12;
            gsap.fromTo(
              card,
              { y: offset },
              {
                y: -offset,
                ease: 'none',
                scrollTrigger: {
                  trigger: notesRef.current,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.85,
                },
              }
            );
          });
        }
      });
    }, rootRef);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      {/* Chapter 1: 175vh Sticky WebGL Silk Shader + Multi-Plane 3D Gyroscope Runway */}
      <Hero />

      {/* Chapter 2: Scrubbed Word-by-Word Editorial Thesis */}
      <section
        ref={thesisRef}
        id="thesis"
        style={{
          overflow: 'hidden',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          background: 'linear-gradient(180deg, rgba(14, 16, 23, 0.42) 0%, rgba(8, 9, 13, 0.7) 100%)',
        }}
      >
        <div
          className="parallax-watermark"
          data-parallax="-85"
          aria-hidden="true"
          style={{ top: 18, right: '-4%' }}
        >
          FOUNDATIONS
        </div>

        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 36,
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
              <span
                data-spin-crosshair
                style={{
                  display: 'inline-block',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                  color: 'var(--color-iris-soft)',
                }}
              >
                +
              </span>
              <span className="label label-iris">01 — Studio Thesis</span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                letterSpacing: '0.16em',
                color: 'var(--color-fg-subtle)',
              }}
            >
              [ SYS.ARCH // 23.81°N · 90.41°E ]
            </span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(24px, 3.7vw, 50px)',
              lineHeight: 1.24,
              letterSpacing: '-0.025em',
              maxWidth: '22ch',
              color: 'var(--color-fg)',
              marginBottom: 42,
            }}
          >
            {THESIS_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="thesis-word"
                style={{
                  display: 'inline-block',
                  marginRight: '0.28em',
                  color:
                    word === 'clean-room' || word === 'completely' || word === 'you.'
                      ? 'var(--color-champagne)'
                      : 'var(--color-fg)',
                }}
              >
                {word}
              </span>
            ))}
          </h2>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 20,
              paddingTop: 26,
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 28px' }}>
              {STUDIO_STANCE.map((item) => (
                <div key={item.num} style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-iris-soft)' }}>
                    {item.num}
                  </span>
                  <span style={{ fontSize: 14, color: 'var(--color-fg-silver)' }}>{item.text}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              data-cursor="OPEN"
              onClick={() => navigate('/about')}
              className="btn btn-secondary mag"
              style={{ padding: '10px 18px', fontSize: 13 }}
            >
              Studio Charter
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Scroll-Velocity Reactive Architectural Telemetry Ribbon */}
      <div
        aria-hidden="true"
        style={{
          overflow: 'hidden',
          borderBottom: '1px solid var(--color-border)',
          background: 'rgba(12, 14, 20, 0.72)',
          padding: '15px 0',
        }}
      >
        <div
          ref={marqueeTrackRef}
          style={{
            display: 'flex',
            width: 'max-content',
            whiteSpace: 'nowrap',
            willChange: 'transform',
          }}
        >
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'flex', alignItems: 'center', gap: 34, paddingRight: 34 }}>
              {RIBBON_ITEMS.map((item) => (
                <div key={`${dup}-${item}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 34 }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      letterSpacing: '0.24em',
                      color: 'var(--color-fg-silver)',
                    }}
                  >
                    {item}
                  </span>
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      background: 'var(--color-iris-soft)',
                    }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Chapter 3: Pinned Horizontal Capabilities Runway — Minimal 180° 3D Flip Cards */}
      <section
        ref={runwayRef}
        id="capabilities"
        style={{
          paddingTop: 'clamp(72px, 9vw, 112px)',
          paddingBottom: 'clamp(72px, 9vw, 112px)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 20,
              marginBottom: 40,
            }}
          >
            <div>
              <div className="label label-iris" style={{ marginBottom: 12 }}>
                02 — Engineering Practices
              </div>
              <h2 className="display-lg" style={{ maxWidth: 620 }}>
                Five disciplines.{' '}
                <span className="serif-editorial" style={{ fontWeight: 400, color: 'var(--color-champagne)' }}>
                  Rotate to inspect.
                </span>
              </h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    letterSpacing: '0.14em',
                    color: 'var(--color-fg)',
                    marginBottom: 8,
                  }}
                >
                  <span ref={practiceNumRef}>01</span>{' '}
                  <span style={{ color: 'var(--color-fg-subtle)' }}>/ 0{SERVICE_PRACTICES.length}</span>
                </div>
                <div
                  style={{
                    width: 120,
                    height: 2,
                    background: 'var(--color-border-bright)',
                    overflow: 'hidden',
                    borderRadius: 2,
                  }}
                >
                  <div
                    ref={progressBarRef}
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--color-champagne), var(--color-iris-soft))',
                      transformOrigin: '0% 50%',
                      transform: 'scaleX(0.2)',
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                data-cursor="VIEW"
                onClick={() => navigate('/services')}
                className="btn btn-secondary mag"
                style={{ padding: '10px 18px', fontSize: 13 }}
              >
                All Practices
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          <div ref={viewportRef} className="capabilities-viewport">
            <div ref={trackRef} className="capabilities-track">
              {SERVICE_PRACTICES.map((practice) => (
                <div key={practice.slug} className="horizontal-panel">
                  <FlipCard3D
                    eyebrow={`Practice ${practice.num}`}
                    title={practice.title}
                    watermark={practice.num}
                    backSummary={practice.tagline}
                    backPoints={practice.deliverables}
                    backTags={practice.stack}
                    ctaLabel="Open Practice"
                    cursorLabel="FLIP"
                    onAction={() => navigate(`/services/${practice.slug}`)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4: Minimal Reference Architectures Index */}
      <section ref={blueprintsRef} id="blueprints" style={{ overflowX: 'clip' }}>
        <div
          className="parallax-watermark"
          data-parallax="-90"
          aria-hidden="true"
          style={{ top: 10, left: '-3%' }}
        >
          BLUEPRINTS
        </div>

        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 20,
              marginBottom: 42,
            }}
          >
            <div>
              <div className="label label-iris" style={{ marginBottom: 12 }}>
                03 — Reference Blueprints
              </div>
              <h2 className="display-lg" style={{ maxWidth: 680 }}>
                Honest topologies.{' '}
                <span className="serif-editorial" style={{ fontWeight: 400, color: 'var(--color-champagne)' }}>
                  Zero vanity claims.
                </span>
              </h2>
            </div>

            <button
              type="button"
              data-cursor="INSPECT"
              onClick={() => navigate('/solutions')}
              className="btn btn-secondary mag"
              style={{ padding: '10px 18px', fontSize: 13 }}
            >
              Interactive Topologies
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div
            onMouseLeave={() => setActiveBlueprint(null)}
            style={{ borderTop: '1px solid var(--color-border)' }}
          >
            {REFERENCE_BLUEPRINTS.map((bp) => {
              const isOpen = activeBlueprint === bp.id;
              return (
                <div
                  key={bp.id}
                  data-cursor="INSPECT"
                  data-active={isOpen}
                  className="blueprint-row hover-line-sweep"
                  onMouseEnter={() => setActiveBlueprint(bp.id)}
                  onClick={() => setActiveBlueprint(isOpen ? null : bp.id)}
                  style={{
                    borderBottom: '1px solid var(--color-border)',
                    padding: '24px 0',
                    cursor: 'pointer',
                    transition: 'background 0.35s ease',
                    background: isOpen
                      ? 'linear-gradient(90deg, rgba(139, 122, 232, 0.06) 0%, rgba(221, 212, 198, 0.015) 45%, transparent 80%)'
                      : 'transparent',
                  }}
                >
                  <div className="blueprint-row-header">
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        letterSpacing: '0.16em',
                        color: isOpen ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)',
                        transition: 'color 0.25s ease',
                      }}
                    >
                      {bp.num}
                    </span>

                    <div
                      style={{
                        transform: isOpen ? 'translateX(8px)' : 'translateX(0px)',
                        transition: 'transform 0.42s var(--ease-expo)',
                      }}
                    >
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10.5,
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: 'var(--color-champagne)',
                          marginBottom: 4,
                        }}
                      >
                        {bp.domain}
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 500,
                          fontSize: 'clamp(18px, 2.2vw, 25px)',
                          lineHeight: 1.2,
                          color: isOpen ? '#FFFFFF' : 'var(--color-fg)',
                          transition: 'color 0.25s ease',
                        }}
                      >
                        {bp.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/solutions');
                      }}
                      className="btn btn-secondary blueprint-row-action"
                      style={{
                        padding: '9px 16px',
                        fontSize: 12.5,
                        borderColor: isOpen ? 'rgba(167, 154, 240, 0.5)' : 'var(--color-border)',
                      }}
                    >
                      Inspect Topology
                      <ArrowUpRight size={13} />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="drawer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div
                          className="two-col-asymmetric"
                          style={{
                            marginTop: 20,
                            paddingTop: 18,
                            paddingLeft: 'clamp(0px, 6vw, 92px)',
                            borderTop: '1px dashed var(--color-border)',
                          }}
                        >
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignContent: 'start' }}>
                            {bp.stack.map((tech) => (
                              <span
                                key={tech}
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: 11,
                                  padding: '4px 10px',
                                  borderRadius: 6,
                                  background: 'rgba(255, 255, 255, 0.03)',
                                  border: '1px solid var(--color-border)',
                                  color: 'var(--color-fg-silver)',
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="blueprint-layer-grid">
                            {bp.layers.map((layer) => (
                              <motion.div
                                key={layer.id}
                                whileHover={{ y: -2, borderColor: 'rgba(167, 154, 240, 0.45)' }}
                                transition={{ duration: 0.2 }}
                                style={{
                                  padding: '12px 14px',
                                  borderRadius: 10,
                                  background: 'rgba(14, 16, 23, 0.78)',
                                  border: '1px solid var(--color-border)',
                                }}
                              >
                                <div
                                  style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: 10,
                                    letterSpacing: '0.14em',
                                    textTransform: 'uppercase',
                                    color: 'var(--color-iris-soft)',
                                    marginBottom: 4,
                                  }}
                                >
                                  {layer.name}
                                </div>
                                <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--color-fg)' }}>
                                  {layer.role}
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter 5A: Architectural Governance Strip */}
      <section style={{ paddingTop: 20, paddingBottom: 'clamp(64px, 8vw, 96px)' }}>
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 24,
            }}
          >
            <div className="label label-iris">Engineering Standards & IP Governance</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--color-fg-muted)' }}>
              <ShieldCheck size={14} color="var(--color-champagne)" />
              <span>Clean-Room Source Handover From Day One</span>
            </div>
          </div>

          <div className="standards-grid">
            {SECURITY_COMMITMENTS.map((item, idx) => {
              const Icon = [ShieldCheck, Layers, Cpu, Compass][idx % 4];
              return (
                <motion.div
                  key={item.label}
                  whileHover={{ backgroundColor: 'rgba(139, 122, 232, 0.045)' }}
                  transition={{ duration: 0.25 }}
                  className="standards-cell"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                    <Icon size={14} color="var(--color-iris-soft)" />
                    <span className="label" style={{ fontSize: 10 }}>
                      {item.label}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 500,
                      fontSize: 18,
                      color: 'var(--color-fg)',
                    }}
                  >
                    {item.value}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter 5B: 4-Phase Delivery Process */}
      <Process />

      {/* Chapter 6A: 2x2 Engineering Notes — Minimal 180° 3D Flip Cards */}
      <section ref={notesRef} style={{ borderTop: '1px solid var(--color-border)', overflowX: 'clip' }}>
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 20,
              marginBottom: 40,
            }}
          >
            <div>
              <div className="label label-iris" style={{ marginBottom: 12 }}>
                05 — Engineering Notes
              </div>
              <h2 className="display-lg">
                Architecture memos &{' '}
                <span className="serif-editorial" style={{ fontWeight: 400, color: 'var(--color-champagne)' }}>
                  playbooks.
                </span>
              </h2>
            </div>

            <button
              type="button"
              data-cursor="VIEW"
              onClick={() => navigate('/insights')}
              className="btn btn-secondary mag"
              style={{ padding: '10px 18px', fontSize: 13 }}
            >
              Read All Memos
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="broadsheet-grid">
            {ENGINEERING_INSIGHTS.map((note, idx) => (
              <div key={note.slug} className="note-parallax-card">
                <FlipCard3D
                  eyebrow={`${note.category} · ${note.readTime}`}
                  title={note.title}
                  watermark={`0${idx + 1}`}
                  backSummary={note.excerpt}
                  backPoints={note.takeaways}
                  ctaLabel="Read Memo"
                  cursorLabel="FLIP"
                  minHeight="clamp(235px, 28vh, 275px)"
                  onAction={() => navigate(`/insights/${note.slug}`)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 6B: Typographic Closing Call to Action */}
      <section
        style={{
          overflow: 'hidden',
          borderTop: '1px solid var(--color-border)',
          background:
            'radial-gradient(65% 80% at 50% 0%, rgba(139, 122, 232, 0.08) 0%, rgba(8, 9, 13, 0) 70%)',
        }}
      >
        <div
          className="parallax-watermark"
          data-parallax="55"
          aria-hidden="true"
          style={{ bottom: -16, left: '50%', transform: 'translateX(-50%)' }}
        >
          QARVETH
        </div>

        <div className="wrap" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 820 }}>
          <div className="label label-iris" style={{ marginBottom: 16 }}>
            Ready To Engineer
          </div>
          <h2 className="display-xl" style={{ marginBottom: 32 }}>
            Engineered to endure.{' '}
            <span className="serif-editorial" style={{ fontWeight: 400, color: 'var(--color-champagne)' }}>
              Built for what comes next.
            </span>
          </h2>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <button
              type="button"
              data-cursor="SCOPE"
              onClick={() => navigate('/contact')}
              className="btn btn-primary btn-sheen mag"
            >
              Scope a Project
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              data-cursor="VIEW"
              onClick={() => navigate('/solutions')}
              className="btn btn-secondary mag"
            >
              Browse Blueprints
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

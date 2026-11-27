'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ArrowUp, ArrowRight, ChevronDown } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SERVICE_PRACTICES, ENGINEERING_INSIGHTS, REFERENCE_BLUEPRINTS } from '../data/firmData';
import { useRouter } from '../router';

const NAV_ITEMS = [
  { path: '/services', num: '01', label: 'Services', hasDropdown: true },
  { path: '/solutions', num: '02', label: 'Blueprints' },
  { path: '/insights', num: '03', label: 'Insights' },
  { path: '/about', num: '04', label: 'Studio' },
];

export function Navigation() {
  const { path, navigate } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesHover, setServicesHover] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      setShowTopBtn(y > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        setServicesHover(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openServices = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    setServicesHover(true);
  };

  const closeServices = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => setServicesHover(false), 160);
  };

  const commandList = [
    { label: 'Home', section: 'Page', route: '/' },
    { label: '01 Services Overview', section: 'Page', route: '/services' },
    { label: '02 Interactive Architecture Blueprints', section: 'Page', route: '/solutions' },
    { label: '03 Engineering Insights Journal', section: 'Page', route: '/insights' },
    { label: '04 Studio, Governance & Overlap', section: 'Page', route: '/about' },
    { label: '05 Project Scope Configurator', section: 'Page', route: '/contact' },
    ...SERVICE_PRACTICES.map((s) => ({ label: s.title, section: 'Practice Spec', route: `/services/${s.slug}` })),
    ...REFERENCE_BLUEPRINTS.map((b) => ({ label: b.title, section: 'Blueprint', route: '/solutions' })),
    ...ENGINEERING_INSIGHTS.map((a) => ({ label: a.title, section: 'Essay', route: `/insights/${a.slug}` })),
  ].filter(
    (c) =>
      c.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.section.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <nav
        className="nav-bar card-glass-blur"
        style={{
          position: 'fixed',
          top: 16,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(16px, 2.4vw, 32px)',
          padding: '7px 8px 7px 18px',
          borderRadius: 'var(--radius-pill)',
          whiteSpace: 'nowrap',
          background: isScrolled ? 'rgba(13, 15, 21, 0.92)' : 'rgba(16, 18, 25, 0.72)',
          border: isScrolled ? '1px solid rgba(232, 230, 225, 0.16)' : '1px solid rgba(232, 230, 225, 0.09)',
          boxShadow: isScrolled ? '0 14px 36px rgba(0, 0, 0, 0.48)' : 'none',
          transition: 'background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
        }}
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="nav-link"
          aria-label="QARVETH Home"
        >
          <BrandLogo size={24} showWordmark />
        </a>

        <div className="nav-links" style={{ display: 'flex', gap: 22, fontSize: 13.5, color: 'var(--color-fg-muted)' }}>
          {NAV_ITEMS.map((item) => {
            const isActive = path === item.path || (item.path !== '/' && path.startsWith(item.path));
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  setServicesHover(false);
                  navigate(item.path);
                }}
                onMouseEnter={() => {
                  if (item.hasDropdown) openServices();
                }}
                onMouseLeave={() => {
                  if (item.hasDropdown) closeServices();
                }}
                className="nav-link"
                style={{
                  position: 'relative',
                  color: isActive ? 'var(--color-fg)' : 'var(--color-fg-muted)',
                  transition: 'color 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 2px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '9.5px',
                    letterSpacing: '0.08em',
                    color: isActive ? 'var(--color-iris-soft)' : 'var(--color-fg-subtle)',
                  }}
                >
                  {item.num}
                </span>
                {item.label}
                {item.hasDropdown && <ChevronDown size={12} style={{ opacity: 0.65 }} />}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: '50%',
                      width: 14,
                      height: 1.5,
                      borderRadius: 2,
                      background: 'var(--color-iris-soft)',
                      transform: 'translateX(-50%)',
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={() => setCommandPaletteOpen(true)}
            aria-label="Quick Search (Ctrl+K)"
            title="Quick Search (Ctrl+K)"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 11px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--color-border)',
              background: 'rgba(255, 255, 255, 0.025)',
              color: 'var(--color-fg-muted)',
              fontSize: 12,
            }}
          >
            <Search size={13} />
            <span className="nav-cta" style={{ fontFamily: 'var(--font-mono)', fontSize: 10, opacity: 0.7 }}>
              ⌘K
            </span>
          </button>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('/contact');
            }}
            className="btn btn-primary btn-sheen nav-cta mag"
            style={{ padding: '10px 18px', fontSize: 13 }}
          >
            <span>Scope Project</span>
            <ArrowRight size={13} />
          </a>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            style={{
              display: 'none',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--color-border-bright)',
              borderRadius: '50%',
              color: 'var(--color-fg)',
              width: 36,
              height: 36,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Services Mega Menu */}
      <AnimatePresence>
        {servicesHover && (
          <div
            style={{
              position: 'fixed',
              top: 70,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              zIndex: 49,
              pointerEvents: 'none',
            }}
          >
            <motion.div
              className="card-glass-blur"
              initial={{ opacity: 0, y: 6, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.99 }}
              transition={{ duration: 0.18 }}
              onMouseEnter={openServices}
              onMouseLeave={closeServices}
              style={{
                width: 'min(820px, 92vw)',
                padding: 20,
                borderRadius: 'var(--radius-xl)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 12,
                background: 'rgba(13, 15, 21, 0.97)',
                boxShadow: 'var(--shadow-lg)',
                pointerEvents: 'auto',
              }}
            >
              {SERVICE_PRACTICES.map((p) => (
                <button
                  key={p.slug}
                  onClick={() => {
                    setServicesHover(false);
                    navigate(`/services/${p.slug}`);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: 14,
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--color-border)',
                    transition: 'border-color 0.2s, background 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(167, 154, 240, 0.4)';
                    e.currentTarget.style.background = 'rgba(139, 122, 232, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--color-border)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                  }}
                >
                  <div className="label label-iris" style={{ fontSize: 9.5, marginBottom: 4 }}>{p.num}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14.5, color: 'var(--color-fg)', marginBottom: 4 }}>
                    {p.title}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--color-fg-muted)', lineHeight: 1.45 }}>{p.tagline}</div>
                </button>
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Command Palette */}
      <AnimatePresence>
        {commandPaletteOpen && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setCommandPaletteOpen(false);
            }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 150,
              display: 'grid',
              placeItems: 'start center',
              paddingTop: '14vh',
              background: 'rgba(6, 7, 10, 0.72)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <motion.div
              className="card-glass-blur"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ duration: 0.18 }}
              style={{
                width: 'min(660px, 92vw)',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                background: '#11131B',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <input
                type="text"
                placeholder="Search pages, services, blueprints, or engineering notes…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                style={{
                  width: '100%',
                  fontSize: 15.5,
                  padding: '18px 22px',
                  border: 0,
                  borderBottom: '1px solid var(--color-border)',
                  background: 'transparent',
                  color: 'var(--color-fg)',
                  fontFamily: 'var(--font-ui)',
                  outline: 'none',
                }}
              />
              <ul style={{ listStyle: 'none', padding: 8, maxHeight: '50vh', overflow: 'auto' }}>
                {commandList.slice(0, 12).map((cmd) => (
                  <li
                    key={`${cmd.label}-${cmd.section}`}
                    onClick={() => {
                      navigate(cmd.route);
                      setCommandPaletteOpen(false);
                      setSearchQuery('');
                    }}
                    style={{
                      padding: '11px 16px',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <span style={{ fontWeight: 500, fontSize: 14 }}>{cmd.label}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '10px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--color-iris-soft)',
                      }}
                    >
                      {cmd.section}
                    </span>
                  </li>
                ))}
                {commandList.length === 0 && (
                  <li style={{ padding: '24px', textAlign: 'center', color: 'var(--color-fg-subtle)' }}>No matches found</li>
                )}
              </ul>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 65,
              background: 'rgba(10, 11, 15, 0.98)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              gap: 18,
            }}
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: '1px solid var(--color-border-bright)',
                background: 'rgba(255,255,255,0.03)',
                color: 'var(--color-fg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={20} />
            </button>

            <nav style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              {[{ path: '/', num: '00', label: 'Home' }, ...NAV_ITEMS, { path: '/contact', num: '05', label: 'Scope & Contact' }].map((item, i) => (
                <motion.a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigate(item.path);
                  }}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: 'clamp(22px, 5vw, 30px)',
                    color: path === item.path ? 'var(--color-iris-soft)' : 'var(--color-fg)',
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 12,
                  }}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.22 }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--color-iris-soft)' }}>{item.num}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            style={{
              position: 'fixed',
              bottom: 76,
              right: 24,
              zIndex: 55,
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'rgba(19, 22, 31, 0.88)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--color-border-bright)',
              color: 'var(--color-fg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

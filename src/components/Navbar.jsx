import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, HardHat } from 'lucide-react';
import { t } from '../theme';

const links = [
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Formación', href: '#formacion' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.35 }
    );
    links.forEach(l => { const el = document.querySelector(l.href); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -72 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          padding: scrolled ? '10px 40px' : '20px 40px',
          background: scrolled ? 'rgba(10,10,8,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(28px)' : 'none',
          borderBottom: scrolled ? `1px solid ${t.border}` : 'none',
          transition: 'all 0.3s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 9, background: t.grad,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <HardHat size={17} color="#0a0a08" strokeWidth={2.5} />
          </div>
          <span style={{ fontWeight: 700, fontSize: '0.9rem', color: t.text, letterSpacing: '-0.02em' }}>
            Verónica Vargas
          </span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 2, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => {
            const isActive = active === l.href.slice(1);
            return (
              <a key={l.href} href={l.href} style={{
                color: isActive ? t.em : t.text3,
                textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500,
                padding: '7px 14px', borderRadius: 8,
                background: isActive ? t.emDim : 'transparent',
                transition: 'all 0.18s ease',
              }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = t.text2; e.currentTarget.style.background = t.surface; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = t.text3; e.currentTarget.style.background = 'transparent'; } }}
              >
                {l.label}
              </a>
            );
          })}
          <a href="#contacto" style={{
            marginLeft: 12, background: t.grad, color: '#0a0a08',
            fontWeight: 700, fontSize: '0.83rem', padding: '8px 20px',
            borderRadius: 50, textDecoration: 'none', transition: 'opacity 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = ''; }}
          >
            Contactar
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(v => !v)} className="mobile-menu-btn"
          style={{ background: 'none', border: 'none', color: t.text, cursor: 'pointer', display: 'none' }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.16 }}
            style={{
              position: 'fixed', top: 58, left: 0, right: 0, zIndex: 99,
              background: 'rgba(10,10,8,0.97)', backdropFilter: 'blur(28px)',
              borderBottom: `1px solid ${t.border}`,
              padding: '10px 20px 18px', display: 'flex', flexDirection: 'column', gap: 3,
            }}
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
                color: t.text, textDecoration: 'none', fontSize: '1rem', fontWeight: 500,
                padding: '12px 16px', borderRadius: 10,
                borderLeft: `2px solid ${t.emBorder}`,
                background: t.surface,
              }}>
                {l.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } .mobile-menu-btn { display: block !important; } }
        @media (max-width: 540px) { nav { padding-left: 18px !important; padding-right: 18px !important; } }
      `}</style>
    </>
  );
}

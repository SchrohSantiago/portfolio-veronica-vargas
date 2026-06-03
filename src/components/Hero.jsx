import { motion } from 'framer-motion';
import { MapPin, ArrowDown, HardHat, CheckCircle } from 'lucide-react';
import { personal, stats } from '../data';
import { t } from '../theme';

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
});

// Safety inspection team with white hardhats — free Unsplash photo, served locally
const BG_IMAGE = '/bg-safety.jpg';

export default function Hero() {
  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
      position: 'relative', padding: '120px 24px 80px', overflow: 'hidden',
    }}>

      {/* Background image with layered dark overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `url(${BG_IMAGE})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 20%',
        backgroundRepeat: 'no-repeat',
      }} />
      {/* Multi-stop overlay: darker at bottom so stats strip reads well */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: `
          linear-gradient(
            to bottom,
            rgba(10,10,8,0.72) 0%,
            rgba(10,10,8,0.62) 40%,
            rgba(10,10,8,0.80) 70%,
            rgba(10,10,8,0.96) 100%
          )
        `,
      }} />
      {/* Subtle emerald tint at top-left */}
      <div style={{
        position: 'absolute', top: '-10%', left: '-10%', zIndex: 1,
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 65%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{ maxWidth: 820, width: '100%', textAlign: 'center', position: 'relative', zIndex: 2 }}>

        {/* Photo */}
        <motion.div {...up(0.05)} style={{ marginBottom: 28 }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {/* Gradient ring */}
            <div style={{
              position: 'absolute', inset: -4, borderRadius: '50%',
              background: t.grad, zIndex: 0,
            }} />
            <img
              src="/foto.jpg"
              alt="Verónica Vargas"
              style={{
                width: 148, height: 148, borderRadius: '50%',
                objectFit: 'cover', objectPosition: 'center 15%',
                position: 'relative', zIndex: 1,
                border: '3px solid #0a0a08',
                boxShadow: '0 4px 40px rgba(0,0,0,0.5)',
                display: 'block',
              }}
            />
          </div>
        </motion.div>

        {/* Badge */}
        <motion.div {...up(0.12)} style={{ marginBottom: 22, display: 'inline-block' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            background: 'rgba(16,185,129,0.15)', border: `1px solid ${t.emBorder}`,
            backdropFilter: 'blur(8px)',
            borderRadius: 50, padding: '5px 16px',
          }}>
            <HardHat size={13} color={t.em} />
            <span style={{ fontSize: '0.76rem', color: t.em, fontWeight: 600, letterSpacing: '0.04em' }}>
              Matrícula vigente · Disponible jornada completa
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 {...up(0.2)} style={{
          fontSize: 'clamp(3rem, 9.5vw, 6rem)',
          fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 0.98,
          marginBottom: 16, color: '#fff',
          textShadow: '0 2px 20px rgba(0,0,0,0.4)',
        }}>
          Verónica{' '}
          <span style={{
            background: t.grad,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            Vargas
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p {...up(0.28)} style={{
          fontSize: 'clamp(0.97rem, 2.4vw, 1.22rem)',
          color: 'rgba(255,255,255,0.75)', fontWeight: 400, marginBottom: 10, lineHeight: 1.55,
        }}>
          Técnica Superior en Higiene y Seguridad en el Trabajo
        </motion.p>

        {/* Meta row */}
        <motion.div {...up(0.34)} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 20, marginBottom: 42, flexWrap: 'wrap',
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.55)', fontSize: '0.84rem' }}>
            <MapPin size={13} color={t.em} /> Bahía Blanca, Buenos Aires
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.55)', fontSize: '0.84rem' }}>
            <CheckCircle size={13} color={t.em} /> Licencia A1.2 – B1
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div {...up(0.42)} style={{
          display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64,
        }}>
          <a href="#contacto" style={{
            background: t.grad, color: '#0a0a08',
            fontWeight: 700, fontSize: '0.92rem', padding: '13px 30px',
            borderRadius: 50, textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: 8,
            boxShadow: '0 2px 24px rgba(16,185,129,0.35)',
            transition: 'all 0.25s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(16,185,129,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 2px 24px rgba(16,185,129,0.35)'; }}
          >
            Contactarme
          </a>
          <a href={`https://wa.me/${personal.whatsapp}`} target="_blank" rel="noopener noreferrer" style={{
            background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)',
            color: '#fff',
            border: '1.5px solid rgba(255,255,255,0.2)',
            fontWeight: 600, fontSize: '0.92rem', padding: '12px 28px',
            borderRadius: 50, textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: 8,
            transition: 'all 0.25s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.transform = ''; }}
          >
            WhatsApp
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div {...up(0.52)} className="stats-strip" style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          background: 'rgba(10,10,8,0.7)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 16, overflow: 'hidden',
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              textAlign: 'center', padding: '22px 10px',
              borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
            }}>
              <div style={{
                fontSize: 'clamp(1.5rem, 3.5vw, 2rem)', fontWeight: 800,
                background: t.grad,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                lineHeight: 1.1, marginBottom: 5,
              }}>{s.value}</div>
              <div style={{ fontSize: '0.74rem', color: 'rgba(255,255,255,0.45)', fontWeight: 500, lineHeight: 1.35 }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        style={{ position: 'absolute', bottom: 26, zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}
      >
        <span style={{ fontSize: '0.66rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}>
          <ArrowDown size={15} color="rgba(255,255,255,0.4)" />
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 540px) {
          .stats-strip { grid-template-columns: repeat(2, 1fr) !important; }
          .stats-strip > div:nth-child(2) { border-right: none !important; }
          .stats-strip > div:nth-child(1), .stats-strip > div:nth-child(2) { border-bottom: 1px solid rgba(255,255,255,0.08); }
        }
      `}</style>
    </section>
  );
}

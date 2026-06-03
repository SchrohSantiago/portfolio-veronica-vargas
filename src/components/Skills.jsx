import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { skills } from '../data';
import { t } from '../theme';
import { CheckCircle2 } from 'lucide-react';

// Alternating emerald / gold for each category
const palette = [
  { color: t.em,        dim: t.emDim,   border: t.emBorder,   icon: '📋' },
  { color: t.gold,      dim: t.goldDim, border: t.goldBorder,  icon: '🔬' },
  { color: t.em,        dim: t.emDim,   border: t.emBorder,   icon: '👥' },
  { color: t.gold,      dim: t.goldDim, border: t.goldBorder,  icon: '💻' },
  { color: t.emLight,   dim: 'rgba(52,211,153,0.1)', border: 'rgba(52,211,153,0.22)', icon: '🌍' },
];

export default function Skills() {
  const [ref, inView] = useInView();

  return (
    <section id="habilidades" style={{
      padding: '110px 24px',
      background: t.bg2,
      borderTop: `1px solid ${t.border}`,
      borderBottom: `1px solid ${t.border}`,
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
        >
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: t.gold, display: 'block', marginBottom: 10 }}>Habilidades</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 12 }}>Competencias técnicas</h2>
            <p style={{ color: t.text3, fontSize: '0.92rem', maxWidth: 460, margin: '0 auto', lineHeight: 1.65 }}>
              Formación completa en normativa SRT, evaluaciones de riesgo y gestión de seguridad laboral.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16 }}>
            {skills.map((group, i) => {
              const p = palette[i] || palette[0];
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22,1,0.36,1] }}
                  style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 17, padding: '24px 20px', transition: 'all 0.22s ease', cursor: 'default' }}
                  whileHover={{ borderColor: p.border, background: p.dim, y: -2 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 16 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: p.dim, border: `1px solid ${p.border}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem',
                    }}>
                      {p.icon}
                    </div>
                    <h3 style={{ color: t.text, fontWeight: 700, fontSize: '0.88rem', lineHeight: 1.3 }}>{group.category}</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {group.items.map((item, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                        <CheckCircle2 size={13} color={p.color} style={{ flexShrink: 0, marginTop: 2 }} />
                        <span style={{ color: t.text2, fontSize: '0.83rem', lineHeight: 1.55 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

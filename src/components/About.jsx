import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { personal } from '../data';
import { t } from '../theme';
import { User, Target, Heart, Zap } from 'lucide-react';

const traits = [
  { icon: Target, label: 'Orientada a resultados', desc: 'Comprometida con el cumplimiento de objetivos y normativas SRT.' },
  { icon: Heart,  label: 'Trato interpersonal',   desc: 'Comunicación efectiva con equipos técnicos y no técnicos.' },
  { icon: Zap,    label: 'Proactividad',           desc: 'Iniciativa para identificar riesgos y proponer mejoras.' },
  { icon: User,   label: 'Trabajo en equipo',      desc: 'Integración fluida en equipos multidisciplinarios.' },
];

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="sobre-mi" style={{ padding: '110px 24px', maxWidth: 1100, margin: '0 auto' }}>
      <motion.div ref={ref}
        initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
      >
        <SectionHeader tag="Sobre mí" tagColor={t.em} title="Perfil profesional"
          sub="Técnica con formación sólida y experiencia práctica en entornos hospitalarios reales." />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginBottom: 36 }}>
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -22 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22,1,0.36,1] }}
            style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: '30px 26px' }}
          >
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: t.emDim, border: `1px solid ${t.emBorder}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
            }}>
              <User size={19} color={t.em} />
            </div>
            <h3 style={{ color: t.text, fontWeight: 700, fontSize: '1rem', marginBottom: 12 }}>Quién soy</h3>
            <p style={{ color: t.text2, fontSize: '0.875rem', lineHeight: 1.82 }}>{personal.bio}</p>
          </motion.div>

          {/* Traits */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {traits.map((tr, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 22 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.14 + i * 0.08, ease: [0.22,1,0.36,1] }}
                style={{
                  background: t.surface, border: `1px solid ${t.border}`,
                  borderRadius: 13, padding: '14px 18px',
                  display: 'flex', alignItems: 'flex-start', gap: 13,
                  transition: 'all 0.22s ease', cursor: 'default',
                }}
                whileHover={{ borderColor: t.emBorder, background: t.emDim, x: 3 }}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: 9, flexShrink: 0,
                  background: t.emDim, border: `1px solid ${t.emBorder}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <tr.icon size={16} color={t.em} />
                </div>
                <div>
                  <div style={{ color: t.text, fontWeight: 600, fontSize: '0.86rem', marginBottom: 2 }}>{tr.label}</div>
                  <div style={{ color: t.text3, fontSize: '0.8rem', lineHeight: 1.5 }}>{tr.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            background: `linear-gradient(135deg, ${t.emDim}, ${t.goldDim})`,
            border: `1px solid ${t.emBorder}`,
            borderRadius: 14, padding: '16px 28px',
            display: 'flex', flexWrap: 'wrap', gap: 22, alignItems: 'center', justifyContent: 'center',
          }}
        >
          {[['📍','Bahía Blanca, Buenos Aires'],['🎂','21 de mayo de 2001'],['🚗','Licencia A1.2 – B1'],['✅','Matrícula vigente'],['⏰','Jornada completa']].map(([icon, text], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: '0.9rem' }}>{icon}</span>
              <span style={{ color: t.text2, fontSize: '0.83rem', fontWeight: 500 }}>{text}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function SectionHeader({ tag, tagColor, title, sub }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 56 }}>
      <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: tagColor, display: 'block', marginBottom: 10 }}>{tag}</span>
      <h2 style={{ fontSize: 'clamp(1.9rem, 5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 12 }}>{title}</h2>
      {sub && <p style={{ color: t.text3, fontSize: '0.92rem', maxWidth: 460, margin: '0 auto', lineHeight: 1.65 }}>{sub}</p>}
    </div>
  );
}

export { SectionHeader };

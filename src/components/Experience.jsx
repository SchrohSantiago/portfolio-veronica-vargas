import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { experience } from '../data';
import { t } from '../theme';
import { Briefcase, GraduationCap, ChevronRight, Quote } from 'lucide-react';

export default function Experience() {
  const [ref, inView] = useInView();

  return (
    <section id="experiencia" style={{ padding: '110px 24px', maxWidth: 1100, margin: '0 auto' }}>
      <motion.div ref={ref}
        initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
      >
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: t.em, display: 'block', marginBottom: 10 }}>Trayectoria</span>
          <h2 style={{ fontSize: 'clamp(1.9rem, 5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 12 }}>Experiencia</h2>
          <p style={{ color: t.text3, fontSize: '0.92rem', maxWidth: 460, margin: '0 auto', lineHeight: 1.65 }}>
            Prácticas profesionalizantes en entorno hospitalario y experiencia laboral en atención al cliente.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          {/* Timeline spine */}
          <div style={{
            position: 'absolute', left: 21, top: 10, bottom: 10, width: 2,
            background: `linear-gradient(to bottom, ${t.em}, ${t.gold}40, transparent)`,
            borderRadius: 2,
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {experience.map((job, i) => {
              const isPractice = job.type === 'Formación profesional';
              const color  = isPractice ? t.em : t.gold;
              const dim    = isPractice ? t.emDim : t.goldDim;
              const border = isPractice ? t.emBorder : t.goldBorder;
              const Icon   = isPractice ? GraduationCap : Briefcase;

              return (
                <motion.div key={i}
                  initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.09, ease: [0.22,1,0.36,1] }}
                  style={{ display: 'flex', gap: 16, paddingLeft: 2 }}
                >
                  {/* Icon dot */}
                  <div style={{
                    width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                    background: dim, border: `1.5px solid ${border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    position: 'relative', zIndex: 1,
                  }}>
                    <Icon size={18} color={color} />
                  </div>

                  {/* Card */}
                  <div
                    style={{ flex: 1, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 17, padding: '20px 24px', transition: 'all 0.22s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.background = dim; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.background = t.surface; }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 4 }}>
                      <div>
                        <span style={{
                          fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
                          color, background: dim, border: `1px solid ${border}`,
                          padding: '2px 10px', borderRadius: 50, marginBottom: 7, display: 'inline-block',
                        }}>{job.type}</span>
                        <h3 style={{ color: t.text, fontWeight: 700, fontSize: '1rem', lineHeight: 1.3, margin: '5px 0 2px' }}>{job.role}</h3>
                        <p style={{ color: t.text2, fontSize: '0.86rem', fontWeight: 500 }}>{job.place}</p>
                      </div>
                      <div style={{
                        background: t.surface, border: `1px solid ${t.border}`,
                        borderRadius: 50, padding: '3px 13px',
                        color: t.text3, fontSize: '0.78rem', fontWeight: 600, whiteSpace: 'nowrap',
                      }}>{job.period}</div>
                    </div>

                    <div style={{ height: 1, background: t.border, margin: '12px 0' }} />

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {job.highlights.map((h, j) => (
                        <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                          <ChevronRight size={13} color={color} style={{ flexShrink: 0, marginTop: 3 }} />
                          <span style={{ color: t.text2, fontSize: '0.84rem', lineHeight: 1.65 }}>{h}</span>
                        </div>
                      ))}
                    </div>

                    {job.reference && (
                      <div style={{
                        marginTop: 16, background: t.surface, border: `1px solid ${t.border}`,
                        borderRadius: 8, padding: '8px 13px', display: 'flex', alignItems: 'center', gap: 7,
                      }}>
                        <Quote size={11} color={t.text3} />
                        <span style={{ color: t.text3, fontSize: '0.76rem' }}>Referencia: {job.reference}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

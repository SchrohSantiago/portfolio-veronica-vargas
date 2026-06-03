import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { education, courses } from '../data';
import { t } from '../theme';
import { GraduationCap, BookOpen, Award, Calendar } from 'lucide-react';

export default function Education() {
  const [ref, inView] = useInView();

  return (
    <section id="formacion" style={{ padding: '110px 24px', background: t.bg2, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
        >
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: t.gold, display: 'block', marginBottom: 10 }}>Formación</span>
            <h2 style={{ fontSize: 'clamp(1.9rem, 5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 12 }}>Educación y cursos</h2>
            <p style={{ color: t.text3, fontSize: '0.92rem', maxWidth: 460, margin: '0 auto', lineHeight: 1.65 }}>
              Formación específica en higiene y seguridad laboral con certificaciones reconocidas.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {/* Academic */}
            <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: t.goldDim, border: `1px solid ${t.goldBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <GraduationCap size={17} color={t.gold} />
                </div>
                <h3 style={{ color: t.text, fontWeight: 700, fontSize: '0.92rem' }}>Formación académica</h3>
              </div>

              {education.map((ed, i) => (
                <div key={i} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 17, padding: '22px 20px', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: t.grad }} />
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: t.goldDim, border: `1px solid ${t.goldBorder}`, borderRadius: 50, padding: '2px 11px', marginBottom: 11 }}>
                    <Award size={11} color={t.gold} />
                    <span style={{ color: t.gold, fontSize: '0.71rem', fontWeight: 700 }}>{ed.detail}</span>
                  </div>
                  <h4 style={{ color: t.text, fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.4, marginBottom: 7 }}>{ed.title}</h4>
                  <p style={{ color: t.text2, fontSize: '0.84rem', marginBottom: 5 }}>{ed.institution}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 13 }}>
                    <Calendar size={11} color={t.text3} />
                    <span style={{ color: t.text3, fontSize: '0.8rem' }}>{ed.period}</span>
                  </div>
                  {ed.extra && (
                    <div style={{ background: t.goldDim, border: `1px solid ${t.goldBorder}`, borderRadius: 8, padding: '9px 13px', color: t.text2, fontSize: '0.79rem', lineHeight: 1.55 }}>
                      📌 {ed.extra}
                    </div>
                  )}
                </div>
              ))}
            </motion.div>

            {/* Courses */}
            <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: t.emDim, border: `1px solid ${t.emBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BookOpen size={17} color={t.em} />
                </div>
                <h3 style={{ color: t.text, fontWeight: 700, fontSize: '0.92rem' }}>Cursos y capacitaciones</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {courses.map((c, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: 16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
                    style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: '13px 17px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 11, transition: 'all 0.22s ease' }}
                    whileHover={{ borderColor: t.emBorder, background: t.emDim, x: 3 }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ color: t.text, fontWeight: 600, fontSize: '0.85rem', marginBottom: 2, lineHeight: 1.4 }}>{c.title}</div>
                      <div style={{ color: t.text3, fontSize: '0.76rem' }}>{c.issuer}</div>
                    </div>
                    <div style={{ background: t.emDim, border: `1px solid ${t.emBorder}`, borderRadius: 50, padding: '2px 11px', color: t.em, fontSize: '0.74rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {c.year}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Languages */}
              <motion.div
                initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.52 }}
                style={{ marginTop: 12, background: `linear-gradient(135deg, ${t.emDim}, ${t.goldDim})`, border: `1px solid ${t.emBorder}`, borderRadius: 12, padding: '14px 17px' }}
              >
                <div style={{ color: t.em, fontSize: '0.8rem', fontWeight: 700, marginBottom: 9 }}>🌍 Idiomas</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[
                    { lang: 'Español',  level: 'Nativo',      c: t.em,       d: t.emDim,   b: t.emBorder },
                    { lang: 'Francés',  level: 'Intermedio',  c: t.gold,     d: t.goldDim, b: t.goldBorder },
                    { lang: 'Inglés',   level: 'Básico',      c: t.text3,    d: 'rgba(107,114,128,0.1)', b: 'rgba(107,114,128,0.2)' },
                  ].map((l, i) => (
                    <div key={i} style={{ background: l.d, border: `1px solid ${l.b}`, borderRadius: 50, padding: '4px 13px', color: l.c, fontSize: '0.78rem', fontWeight: 600 }}>
                      {l.lang} · {l.level}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

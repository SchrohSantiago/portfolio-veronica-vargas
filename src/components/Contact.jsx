import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { personal } from '../data';
import { t } from '../theme';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const channels = [
  { icon: Mail,   label: 'Email',              value: personal.email,          href: `mailto:${personal.email}`,                        color: t.em,   dim: t.emDim,   border: t.emBorder,   desc: 'Respuesta en 24 h' },
  { icon: Phone,  label: 'Teléfono / WhatsApp', value: `+54 ${personal.phone}`, href: `https://wa.me/${personal.whatsapp}`,              color: t.gold, dim: t.goldDim, border: t.goldBorder, desc: 'Disponible todos los días', external: true },
  { icon: MapPin, label: 'Ubicación',           value: personal.location,       href: null,                                              color: t.em,   dim: t.emDim,   border: t.emBorder,   desc: 'Disponible para traslados' },
];

const inputStyle = {
  width: '100%', background: 'rgba(255,255,255,0.05)',
  border: `1px solid rgba(255,255,255,0.1)`, borderRadius: 10,
  padding: '12px 16px', color: '#fafaf9', fontSize: '0.9rem',
  outline: 'none', fontFamily: 'Inter, sans-serif',
  transition: 'border-color 0.2s ease',
};

export default function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm]     = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('https://formsubmit.co/ajax/veronicavargashys@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: '📩 Nuevo mensaje desde tu portfolio',
          _captcha: 'false',
        }),
      });
      const data = await res.json();
      if (data.success === 'true' || data.success === true) {
        setStatus('success');
      } else if (typeof data.message === 'string' && data.message.toLowerCase().includes('activation')) {
        setStatus('activate');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contacto" style={{ padding: '110px 24px 60px', maxWidth: 1100, margin: '0 auto' }}>
      <motion.div ref={ref}
        initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
      >
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: t.em, display: 'block', marginBottom: 10 }}>Contacto</span>
          <h2 style={{ fontSize: 'clamp(1.9rem, 5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.03em', color: t.text, marginBottom: 12 }}>Hablemos</h2>
          <p style={{ color: t.text3, fontSize: '0.92rem', maxWidth: 460, margin: '0 auto', lineHeight: 1.65 }}>
            Disponible para incorporarme de inmediato. Contactame por el canal que prefieras.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, alignItems: 'start' }}>

          {/* Left: channels + info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {channels.map((ch, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -18 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                {ch.href ? (
                  <a href={ch.href} target={ch.external ? '_blank' : undefined} rel={ch.external ? 'noopener noreferrer' : undefined}
                    style={{ display: 'flex', alignItems: 'center', gap: 14, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: '16px 18px', textDecoration: 'none', transition: 'all 0.22s ease' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = ch.border; e.currentTarget.style.background = ch.dim; e.currentTarget.style.transform = 'translateX(3px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.background = t.surface; e.currentTarget.style.transform = ''; }}
                  >
                    <ChannelIcon ch={ch} />
                  </a>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, padding: '16px 18px' }}>
                    <ChannelIcon ch={ch} />
                  </div>
                )}
              </motion.div>
            ))}

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.3 }}
              style={{ background: `linear-gradient(135deg, ${t.emDim}, ${t.goldDim})`, border: `1px solid ${t.emBorder}`, borderRadius: 14, padding: '18px 18px' }}
            >
              <div style={{ color: t.text, fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>✅ Disponible de inmediato</div>
              <div style={{ color: t.text2, fontSize: '0.82rem', lineHeight: 1.6 }}>
                Matrícula vigente · Jornada completa · Bahía Blanca y alrededores
              </div>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.12 }}
            style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, padding: '32px 28px' }}
          >
            {/* Top gradient bar */}
            <div style={{ height: 3, background: t.grad, borderRadius: '20px 20px 0 0', margin: '-32px -28px 28px' }} />

            <h3 style={{ color: t.text, fontWeight: 700, fontSize: '1.05rem', marginBottom: 6 }}>Enviame un mensaje</h3>
            <p style={{ color: t.text3, fontSize: '0.82rem', marginBottom: 24 }}>
              Respondo a la brevedad · Primera respuesta activará el servicio de email
            </p>

            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <CheckCircle size={44} color={t.em} style={{ marginBottom: 14 }} />
                <div style={{ color: t.text, fontWeight: 700, fontSize: '1.05rem', marginBottom: 6 }}>¡Mensaje enviado!</div>
                <div style={{ color: t.text2, fontSize: '0.86rem' }}>Verónica te responderá a la brevedad.</div>
                <button onClick={() => { setStatus('idle'); setForm({ name: '', email: '', message: '' }); }}
                  style={{ marginTop: 20, background: t.emDim, border: `1px solid ${t.emBorder}`, color: t.em, padding: '8px 20px', borderRadius: 50, cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                  Enviar otro
                </button>
              </div>
            ) : status === 'activate' ? (
              <div style={{ textAlign: 'center', padding: '32px 0' }}>
                <div style={{ fontSize: '2.4rem', marginBottom: 14 }}>📧</div>
                <div style={{ color: t.text, fontWeight: 700, fontSize: '1.05rem', marginBottom: 8 }}>¡Activá el formulario!</div>
                <div style={{ color: t.text2, fontSize: '0.86rem', lineHeight: 1.7, marginBottom: 20, maxWidth: 300, margin: '0 auto 20px' }}>
                  Formsubmit envió un email a{' '}
                  <span style={{ color: t.em, fontWeight: 600 }}>{personal.email}</span>.
                  <br />Hacé click en <strong style={{ color: t.text }}>"Activate Form"</strong> y el mensaje se enviará automáticamente.
                </div>
                <div style={{ background: t.emDim, border: `1px solid ${t.emBorder}`, borderRadius: 10, padding: '10px 16px', fontSize: '0.8rem', color: t.text2, marginBottom: 20 }}>
                  💡 Esto solo se hace una vez. Después el formulario funciona sin pasos extra.
                </div>
                <button onClick={() => setStatus('idle')}
                  style={{ background: t.emDim, border: `1px solid ${t.emBorder}`, color: t.em, padding: '8px 20px', borderRadius: 50, cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                  Reenviar mensaje
                </button>
              </div>
            ) : status === 'error' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <AlertCircle size={44} color={t.gold} style={{ marginBottom: 14 }} />
                <div style={{ color: t.text, fontWeight: 700, fontSize: '1.05rem', marginBottom: 6 }}>Algo salió mal</div>
                <div style={{ color: t.text2, fontSize: '0.86rem', marginBottom: 16 }}>
                  Escribile directamente a <a href={`mailto:${personal.email}`} style={{ color: t.em }}>{personal.email}</a>
                </div>
                <button onClick={() => setStatus('idle')}
                  style={{ background: t.goldDim, border: `1px solid ${t.goldBorder}`, color: t.gold, padding: '8px 20px', borderRadius: 50, cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                  Reintentar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={{ color: t.text2, fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Tu nombre</label>
                  <input
                    name="name" required value={form.name} onChange={handleChange}
                    placeholder="Nombre completo"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = t.emBorder}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <div>
                  <label style={{ color: t.text2, fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Tu email</label>
                  <input
                    name="email" type="email" required value={form.email} onChange={handleChange}
                    placeholder="correo@ejemplo.com"
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = t.emBorder}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <div>
                  <label style={{ color: t.text2, fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Mensaje</label>
                  <textarea
                    name="message" required value={form.message} onChange={handleChange}
                    placeholder="Contame de qué se trata la búsqueda..."
                    rows={4}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
                    onFocus={e => e.target.style.borderColor = t.emBorder}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <button
                  type="submit" disabled={status === 'loading'}
                  style={{
                    background: t.grad, color: '#0a0a08',
                    fontWeight: 700, fontSize: '0.92rem', padding: '13px',
                    borderRadius: 10, border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    transition: 'opacity 0.2s, transform 0.2s',
                    opacity: status === 'loading' ? 0.7 : 1,
                  }}
                  onMouseEnter={e => { if (status !== 'loading') { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.opacity = '0.9'; } }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.opacity = status === 'loading' ? '0.7' : '1'; }}
                >
                  {status === 'loading' ? <><Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> Enviando…</> : <><Send size={15} /> Enviar mensaje</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </motion.div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: rgba(168,162,158,0.45); }
      `}</style>
    </section>
  );
}

function ChannelIcon({ ch }) {
  return (
    <>
      <div style={{ width: 40, height: 40, borderRadius: 11, background: ch.dim, border: `1px solid ${ch.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <ch.icon size={18} color={ch.color} />
      </div>
      <div>
        <div style={{ color: t.text3, fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 3 }}>{ch.label}</div>
        <div style={{ color: t.text, fontWeight: 700, fontSize: '0.9rem', marginBottom: 1 }}>{ch.value}</div>
        <div style={{ color: t.text3, fontSize: '0.76rem' }}>{ch.desc}</div>
      </div>
    </>
  );
}

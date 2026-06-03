import { HardHat, Mail, Phone } from 'lucide-react';
import { personal } from '../data';
import { t } from '../theme';

export default function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${t.border}`, padding: '32px 40px', background: t.bg2 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: t.grad, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <HardHat size={17} color="#0a0a08" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ color: t.text, fontWeight: 700, fontSize: '0.88rem' }}>Verónica Vargas</div>
            <div style={{ color: t.text3, fontSize: '0.72rem' }}>Técnica en HyS · Matrícula vigente</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <a href={`mailto:${personal.email}`}
            style={{ color: t.text3, textDecoration: 'none', fontSize: '0.81rem', display: 'flex', alignItems: 'center', gap: 5, transition: 'color 0.18s' }}
            onMouseEnter={e => e.currentTarget.style.color = t.em}
            onMouseLeave={e => e.currentTarget.style.color = t.text3}
          >
            <Mail size={12} /> {personal.email}
          </a>
          <a href={`https://wa.me/${personal.whatsapp}`} target="_blank" rel="noopener noreferrer"
            style={{ color: t.text3, textDecoration: 'none', fontSize: '0.81rem', display: 'flex', alignItems: 'center', gap: 5, transition: 'color 0.18s' }}
            onMouseEnter={e => e.currentTarget.style.color = t.gold}
            onMouseLeave={e => e.currentTarget.style.color = t.text3}
          >
            <Phone size={12} /> {personal.phone}
          </a>
        </div>

        <div style={{ color: t.border, fontSize: '0.74rem' }}>© 2026 Verónica Vargas</div>
      </div>
    </footer>
  );
}

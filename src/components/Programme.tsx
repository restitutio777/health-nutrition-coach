import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { FloatingBlob } from './OrganicShapes';

const programmes = [
  {
    duration: '4 Wochen',
    title: 'Ernährungs-Reset',
    desc: 'Der Kickstart für alle, die endlich ins Tun kommen wollen.',
    items: ['Individuelle Analyse', 'Maßgeschneiderter Ernährungsplan', '4 Coaching-Sessions', 'Exklusives Rezeptbuch'],
    price: '€690',
    featured: false,
  },
  {
    duration: '3 Monate',
    title: 'Deep Dive',
    desc: 'Für nachhaltige Veränderung: wir gehen an die Wurzel.',
    items: ['Umfassende Blutbild-Analyse', '12 Coaching-Sessions', 'Individueller Ernährungsplan', 'Täglicher Messenger-Support', 'Stressmanagement-Guide'],
    price: '€1.890',
    featured: true,
    badge: 'Beliebtestes Programm',
  },
  {
    duration: 'Halbtags / Ganztags',
    title: 'Firmen-Workshops',
    desc: 'Gesunde Ernährung als Team-Investment.',
    items: ['Interaktiver Ernährungs-Workshop', 'Gemeinsame Meal-Prep Session', 'Umfangreiche Handouts', 'Follow-up Q&A'],
    price: 'Ab €1.200',
    priceSub: 'je nach Gruppengröße',
    featured: false,
  },
];

export default function Programme() {
  return (
    <section
      id="programme"
      className="relative overflow-hidden"
      style={{ background: '#FAFAF6', paddingTop: 120, paddingBottom: 120 }}
    >
      <div style={{ height: 1, background: '#E3EAD8', position: 'absolute', top: 0, left: 0, right: 0 }} />

      {/* Subtle floating blobs */}
      <FloatingBlob
        color="rgba(94,122,60,0.03)"
        size={350}
        style={{ top: 80, right: -120 }}
      />
      <FloatingBlob
        color="rgba(212,220,200,0.2)"
        size={300}
        style={{ bottom: 60, left: -100 }}
      />

      <div style={{ maxWidth: 1180 }} className="mx-auto px-6 relative z-10">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          style={{ marginBottom: 64 }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div>
            <span
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#6A7A5C',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Programme
            </span>
            <h2
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 600,
                color: '#1E2B18',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              Finde dein Programm
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ background: '#E3EAD8' }}>
          {programmes.map((prog, i) => (
            <motion.div
              key={i}
              className="flex flex-col"
              style={{
                background: prog.featured ? '#1E2B18' : '#FAFAF6',
                padding: '40px 36px',
                position: 'relative',
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
            >
              {prog.badge && (
                <div
                  style={{
                    fontFamily: 'Inter Tight, sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#F2A67B',
                    marginBottom: 24,
                  }}
                >
                  {prog.badge}
                </div>
              )}

              <div style={{ flex: 1 }}>
                <span
                  style={{
                    fontFamily: 'Inter Tight, sans-serif',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: prog.featured ? 'rgba(255,255,255,0.4)' : '#6A7A5C',
                    display: 'block',
                    marginBottom: 12,
                  }}
                >
                  {prog.duration}
                </span>

                <h3
                  style={{
                    fontFamily: 'Fraunces, serif',
                    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                    fontWeight: 600,
                    color: prog.featured ? '#FFFFFF' : '#1E2B18',
                    letterSpacing: '-0.03em',
                    lineHeight: 1.1,
                    margin: '0 0 12px',
                  }}
                >
                  {prog.title}
                </h3>

                <p
                  style={{
                    fontFamily: 'Inter Tight, sans-serif',
                    fontSize: 14,
                    fontWeight: 300,
                    color: prog.featured ? 'rgba(255,255,255,0.6)' : '#6A7A5C',
                    lineHeight: 1.65,
                    margin: '0 0 32px',
                  }}
                >
                  {prog.desc}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 40px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {prog.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        style={{
                          width: 14,
                          height: 14,
                          color: '#5E7A3C',
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: 'Inter Tight, sans-serif',
                          fontSize: 13,
                          color: prog.featured ? 'rgba(255,255,255,0.7)' : '#6A7A5C',
                        }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ borderTop: `1px solid ${prog.featured ? 'rgba(255,255,255,0.1)' : '#E3EAD8'}`, paddingTop: 28 }}>
                <div style={{ marginBottom: 20 }}>
                  <span
                    style={{
                      fontFamily: 'Fraunces, serif',
                      fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                      fontWeight: 600,
                      color: prog.featured ? '#FFFFFF' : '#1E2B18',
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {prog.price}
                  </span>
                  {prog.priceSub && (
                    <span
                      style={{
                        fontFamily: 'Inter Tight, sans-serif',
                        fontSize: 12,
                        color: '#6A7A5C',
                        display: 'block',
                        marginTop: 4,
                      }}
                    >
                      {prog.priceSub}
                    </span>
                  )}
                </div>
                <a
                  href="#kontakt"
                  className="block text-center"
                  style={{
                    fontFamily: 'Inter Tight, sans-serif',
                    fontWeight: 500,
                    fontSize: 14,
                    padding: '13px 24px',
                    background: prog.featured ? '#5E7A3C' : 'transparent',
                    color: prog.featured ? '#FFFFFF' : '#1E2B18',
                    border: prog.featured ? 'none' : '1px solid #E3EAD8',
                    textDecoration: 'none',
                    letterSpacing: '0.01em',
                    transition: 'background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    if (prog.featured) {
                      el.style.background = '#4C6630';
                    } else {
                      el.style.background = '#1E2B18';
                      el.style.color = '#FFFFFF';
                      el.style.borderColor = '#1E2B18';
                    }
                    el.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    if (prog.featured) {
                      el.style.background = '#5E7A3C';
                    } else {
                      el.style.background = 'transparent';
                      el.style.color = '#1E2B18';
                      el.style.borderColor = '#E3EAD8';
                    }
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  {prog.featured ? 'Jetzt starten' : 'Jetzt anfragen'}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

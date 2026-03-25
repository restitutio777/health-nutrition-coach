import { Instagram, Linkedin } from 'lucide-react';

const navLinks = ['Philosophie', 'Programme', 'Über mich', 'Rezepte', 'Kontakt'];
const programmes = ['Ernährungs-Reset', 'Deep Dive', 'Firmen-Workshops', 'Kostenlose Beratung'];

export default function Footer() {
  return (
    <footer style={{ background: '#1E2B18' }}>
      <div style={{ maxWidth: 1180 }} className="mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16">
          <div className="flex flex-col" style={{ gap: 16 }}>
            <a
              href="#hero"
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: 17,
                fontWeight: 600,
                color: 'white',
                letterSpacing: '-0.03em',
                textDecoration: 'none',
              }}
            >
              Marie Feldmann
            </a>
            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 13,
                fontWeight: 300,
                color: 'rgba(255,255,255,0.4)',
                lineHeight: 1.75,
                maxWidth: 240,
                margin: 0,
              }}
            >
              Ganzheitliches Ernährungscoaching für ein Leben, das sich wirklich gut anfühlt.
            </p>
            <div className="flex gap-2 mt-2">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Linkedin, label: 'LinkedIn' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    color: 'rgba(255,255,255,0.5)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.12)'; el.style.color = 'white'; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = 'rgba(255,255,255,0.06)'; el.style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  <Icon style={{ width: 15, height: 15 }} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)',
                marginBottom: 18,
                marginTop: 0,
              }}
            >
              Navigation
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {navLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-').replace('ü', 'ue')}`}
                    style={{
                      fontFamily: 'Inter Tight, sans-serif',
                      fontSize: 13,
                      color: 'rgba(255,255,255,0.45)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'white')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)',
                marginBottom: 18,
                marginTop: 0,
              }}
            >
              Programme
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {programmes.map((item) => (
                <li key={item}>
                  <a
                    href="#programme"
                    style={{
                      fontFamily: 'Inter Tight, sans-serif',
                      fontSize: 13,
                      color: 'rgba(255,255,255,0.45)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'white')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.25)',
                marginBottom: 18,
                marginTop: 0,
              }}
            >
              Kontakt
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href="mailto:hallo@mariefeldmann.de"
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.45)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'white')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)')}
              >
                hallo@mariefeldmann.de
              </a>
              <span
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.3)',
                }}
              >
                Berlin, Deutschland
              </span>
              <span
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 11,
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.35)',
                  display: 'inline-block',
                  marginTop: 4,
                  letterSpacing: '0.04em',
                }}
              >
                Zertifiziert §20 SGB V
              </span>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p style={{ fontFamily: 'Inter Tight, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.2)', margin: 0 }}>
            © 2026 Marie Feldmann Ernährungscoaching
          </p>
          <div className="flex items-center gap-6">
            {['Impressum', 'Datenschutz'].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.2)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.2)')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

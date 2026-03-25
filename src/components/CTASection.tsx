import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { WaveDivider, LeafDecoration } from './OrganicShapes';

export default function CTASection() {
  return (
    <section
      id="kontakt"
      className="relative overflow-hidden"
      style={{ background: '#5E7A3C', paddingTop: 160, paddingBottom: 160 }}
    >
      {/* Wave divider at top */}
      <WaveDivider fill="#FAFAF6" flip />

      {/* Decorative leaf */}
      <LeafDecoration
        color="rgba(255,255,255,0.12)"
        size={220}
        variant={2}
        style={{ top: 60, right: 40 }}
      />

      <div style={{ maxWidth: 1180 }} className="mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            className="lg:col-span-7 flex flex-col"
            style={{ gap: 20 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.5)',
                display: 'block',
              }}
            >
              Kostenlos & unverbindlich
            </span>
            <h2
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                lineHeight: 0.95,
                margin: 0,
                letterSpacing: '-0.04em',
              }}
            >
              Bereit, dich gut zu fühlen?
            </h2>
            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 16,
                fontWeight: 300,
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.75,
                maxWidth: 480,
                margin: 0,
              }}
            >
              In einem kostenlosen 15-Minuten-Gespräch finden wir heraus, welches Programm zu dir passt.
            </p>
          </motion.div>

          <motion.div
            className="lg:col-span-5 flex flex-col"
            style={{ gap: 16 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          >
            <a
              href="mailto:hallo@mariefeldmann.de"
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontWeight: 600,
                fontSize: 16,
                padding: '18px 36px',
                background: '#FFFFFF',
                color: '#1E2B18',
                textDecoration: 'none',
                letterSpacing: '0.01em',
                display: 'block',
                textAlign: 'center',
                transition: 'background 0.2s, transform 0.15s',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#EBF3DF'; el.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#FFFFFF'; el.style.transform = 'translateY(0)'; }}
            >
              Kostenlose Erstberatung buchen
            </a>

            <div className="flex flex-col gap-3 pt-2">
              <a
                href="mailto:hallo@mariefeldmann.de"
                className="flex items-center gap-2"
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.6)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'white')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)')}
              >
                <Mail style={{ width: 14, height: 14 }} />
                hallo@mariefeldmann.de
              </a>
              <a
                href="tel:+4930123456"
                className="flex items-center gap-2"
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.6)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'white')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)')}
              >
                <Phone style={{ width: 14, height: 14 }} />
                +49 30 123 456 789
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider at bottom into footer */}
      <WaveDivider fill="#1E2B18" />
    </section>
  );
}

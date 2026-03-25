import { motion } from 'framer-motion';
import { BlobShape, LeafDecoration, DotPattern } from './OrganicShapes';

const credentials = ['DGE-Ernährungsberaterin', 'Heilpraktikerin', '§20 SGB V', 'Mindfulness-Coach'];

export default function AboutMe() {
  return (
    <section
      id="ueber-mich"
      className="relative overflow-hidden"
      style={{ background: '#FFF8F3', paddingTop: 120, paddingBottom: 120 }}
    >
      <div style={{ maxWidth: 1180 }} className="mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Organic blob behind portrait */}
            <BlobShape
              color="rgba(242,212,188,0.4)"
              size={500}
              variant={3}
              style={{ top: -40, left: -70, zIndex: 0 }}
            />
            {/* Leaf decoration */}
            <LeafDecoration
              color="#E8C8A8"
              size={150}
              variant={3}
              style={{ bottom: -10, right: -10, zIndex: 2 }}
            />
            {/* Dot pattern */}
            <DotPattern
              color="#E8C8A8"
              rows={4}
              cols={4}
              gap={14}
              dotSize={2}
              style={{ top: -15, right: -20, zIndex: 2 }}
            />

            <div className="relative" style={{ zIndex: 1 }}>
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=800"
                alt="Marie Feldmann"
                loading="lazy"
                className="w-full object-cover object-top"
                style={{
                  height: 'clamp(400px, 55vw, 620px)',
                  borderRadius: '40% 60% 70% 30% / 50% 40% 60% 50%',
                }}
              />
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7 flex flex-col"
            style={{ gap: 28 }}
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#B87040',
                  display: 'block',
                  marginBottom: 20,
                }}
              >
                Über mich
              </span>
              <h2
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 600,
                  color: '#1E2B18',
                  lineHeight: 1.1,
                  letterSpacing: '-0.03em',
                  margin: 0,
                }}
              >
                Marie Feldmann
              </h2>
            </div>

            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 16,
                fontWeight: 300,
                color: '#5A3D2B',
                lineHeight: 1.8,
                maxWidth: 520,
                margin: 0,
              }}
            >
              Zertifizierte Ernährungsberaterin (DGE), Heilpraktikerin und leidenschaftliche Köchin. Ich glaube daran, dass gutes Essen heilt, verbindet und Freude macht — ohne Verzicht und Verbote.
            </p>

            <div
              style={{
                borderTop: '1px solid #F2D4BC',
                borderBottom: '1px solid #F2D4BC',
                paddingTop: 24,
                paddingBottom: 24,
              }}
            >
              <div className="flex flex-wrap gap-2">
                {credentials.map((c) => (
                  <span
                    key={c}
                    style={{
                      fontFamily: 'Inter Tight, sans-serif',
                      fontSize: 12,
                      fontWeight: 500,
                      color: '#5A3D2B',
                      background: 'rgba(255,255,255,0.8)',
                      padding: '6px 14px',
                      border: '1px solid #F2D4BC',
                      letterSpacing: '0.01em',
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 14,
                color: '#8A6040',
                lineHeight: 1.7,
                margin: 0,
                fontStyle: 'italic',
              }}
            >
              <span style={{ fontStyle: 'normal', fontWeight: 500, color: '#1E2B18' }}>Geheimes Laster:</span>{' '}
              Nutella direkt aus dem Glas. Ja, wirklich.
            </p>

            <div>
              <a
                href="#kontakt"
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontWeight: 500,
                  fontSize: 14,
                  padding: '13px 28px',
                  background: '#1E2B18',
                  color: 'white',
                  textDecoration: 'none',
                  letterSpacing: '0.01em',
                  display: 'inline-block',
                  transition: 'background 0.2s, transform 0.15s',
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#2E3F28'; el.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#1E2B18'; el.style.transform = 'translateY(0)'; }}
              >
                Kostenlose Erstberatung buchen
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

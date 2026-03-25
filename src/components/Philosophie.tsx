import { motion } from 'framer-motion';
import { BlobShape, LeafDecoration, DotPattern, WaveDivider } from './OrganicShapes';

const principles = [
  { text: 'Echte Lebensmittel statt Supplements' },
  { text: 'Körpersignale verstehen lernen' },
  { text: 'Alltagstauglich, nicht dogmatisch' },
  { text: 'Wissenschaftlich fundiert' },
];

export default function Philosophie() {
  return (
    <section
      id="philosophie"
      className="relative overflow-hidden"
      style={{ background: '#F5F3EE', paddingTop: 140, paddingBottom: 140 }}
    >
      {/* Wave divider at top */}
      <WaveDivider fill="#FFFFFF" flip />

      <div style={{ maxWidth: 1180 }} className="mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          <motion.div
            className="lg:col-span-5 order-2 lg:order-1 relative"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Blob behind image */}
            <BlobShape
              color="rgba(212,220,200,0.5)"
              size={480}
              variant={2}
              style={{ top: -50, left: -60, zIndex: 0 }}
            />
            {/* Leaf decoration */}
            <LeafDecoration
              color="#C8D6B8"
              size={160}
              variant={2}
              style={{ top: -30, left: -20, zIndex: 2 }}
            />
            {/* Dot pattern */}
            <DotPattern
              color="#C8D6B8"
              rows={4}
              cols={4}
              gap={14}
              dotSize={2}
              style={{ bottom: 10, left: -25, zIndex: 2 }}
            />

            <div className="relative" style={{ zIndex: 1 }}>
              <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
                alt="Frische Zutaten"
                loading="lazy"
                className="w-full object-cover"
                style={{
                  height: 'clamp(360px, 45vw, 560px)',
                  borderRadius: '70% 30% 40% 60% / 40% 60% 40% 60%',
                }}
              />
              <motion.div
                className="absolute"
                style={{
                  bottom: -20,
                  right: -20,
                  background: '#FFFFFF',
                  padding: '20px 24px',
                  maxWidth: 220,
                  zIndex: 3,
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <p
                  style={{
                    fontFamily: 'Fraunces, serif',
                    fontSize: 28,
                    fontWeight: 600,
                    color: '#1E2B18',
                    letterSpacing: '-0.04em',
                    margin: 0,
                    lineHeight: 1,
                  }}
                >
                  9 Jahre
                </p>
                <p
                  style={{
                    fontFamily: 'Inter Tight, sans-serif',
                    fontSize: 12,
                    color: '#6A7A5C',
                    marginTop: 4,
                    margin: '4px 0 0',
                  }}
                >
                  Erfahrung im Coaching
                </p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7 order-1 lg:order-2 flex flex-col"
            style={{ gap: 32 }}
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
                  color: '#6A7A5C',
                  display: 'block',
                  marginBottom: 20,
                }}
              >
                Mein Ansatz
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
                Keine Diät. Ein neues Verhältnis zu dir selbst.
              </h2>
            </div>

            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 16,
                fontWeight: 300,
                color: '#4A5E3A',
                lineHeight: 1.8,
                margin: 0,
                maxWidth: 520,
              }}
            >
              Ich arbeite ganzheitlich: Ernährung, Bewegung, Stressmanagement und Mindset. Denn was du isst, ist nur ein Teil der Geschichte. Wie du isst, warum du isst und was dein Körper wirklich braucht — das verändert alles.
            </p>

            <div style={{ borderTop: '1px solid #E3EAD8', paddingTop: 32 }}>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 0 }}>
                {principles.map((p, i) => (
                  <motion.li
                    key={i}
                    className="flex items-center justify-between"
                    style={{
                      paddingTop: 16,
                      paddingBottom: 16,
                      borderBottom: '1px solid #E3EAD8',
                    }}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.2 + i * 0.07, duration: 0.4 }}
                  >
                    <span
                      style={{
                        fontFamily: 'Inter Tight, sans-serif',
                        fontSize: 14,
                        fontWeight: 400,
                        color: '#1E2B18',
                        letterSpacing: '0.01em',
                      }}
                    >
                      {p.text}
                    </span>
                    <span
                      style={{
                        fontFamily: 'Fraunces, serif',
                        fontSize: 11,
                        color: '#5E7A3C',
                        letterSpacing: '0.04em',
                      }}
                    >
                      ✓
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider at bottom */}
      <WaveDivider fill="#FAFAF6" />
    </section>
  );
}

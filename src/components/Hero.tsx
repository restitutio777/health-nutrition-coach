import { motion } from 'framer-motion';
import { BlobShape, DotPattern, LeafDecoration, WaveDivider } from './OrganicShapes';

const headlineWords = ['Iss', 'dich', 'frei.'];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-end overflow-hidden"
      style={{ background: '#FAFAF6', paddingTop: 72 }}
    >
      {/* Floating background blob */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          width: 600,
          height: 600,
          borderRadius: '40% 60% 55% 45% / 50% 40% 60% 50%',
          background: 'rgba(94,122,60,0.04)',
          filter: 'blur(60px)',
          top: -100,
          right: -200,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />

      <div style={{ maxWidth: 1180 }} className="mx-auto px-6 w-full pb-16 lg:pb-24 pt-20 lg:pt-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-8">

          <div className="lg:col-span-7 flex flex-col" style={{ gap: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#6A7A5C',
                marginBottom: 32,
              }}
            >
              Ganzheitliche Ernährung · Berlin
            </motion.div>

            <h1
              style={{
                fontFamily: 'Fraunces, serif',
                fontWeight: 600,
                letterSpacing: '-0.04em',
                lineHeight: 0.92,
                margin: 0,
                marginBottom: 40,
              }}
            >
              {headlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  className="block"
                  style={{
                    fontSize: 'clamp(4.5rem, 12vw, 9rem)',
                    color: i === 2 ? '#5E7A3C' : '#1E2B18',
                  }}
                  initial={{ opacity: 0, y: 48 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 items-start"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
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
                  transition: 'background 0.2s, transform 0.15s',
                  display: 'inline-block',
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#2E3F28'; el.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = '#1E2B18'; el.style.transform = 'translateY(0)'; }}
              >
                Kostenlose Erstberatung
              </a>
              <a
                href="#programme"
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontWeight: 400,
                  fontSize: 14,
                  padding: '13px 28px',
                  color: '#6A7A5C',
                  textDecoration: 'none',
                  letterSpacing: '0.01em',
                  border: '1px solid #E3EAD8',
                  transition: 'color 0.2s, border-color 0.2s, transform 0.15s',
                  display: 'inline-block',
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#1E2B18'; el.style.borderColor = '#1E2B18'; el.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#6A7A5C'; el.style.borderColor = '#E3EAD8'; el.style.transform = 'translateY(0)'; }}
              >
                Programme entdecken
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between relative" style={{ gap: 24 }}>
            {/* Organic blob behind image */}
            <BlobShape
              color="#E3EAD8"
              size={520}
              variant={1}
              style={{ top: -40, right: -60, zIndex: 0 }}
            />
            {/* Leaf decoration */}
            <LeafDecoration
              color="#C8D6B8"
              size={180}
              variant={1}
              style={{ top: -20, right: -30, zIndex: 2 }}
            />
            {/* Dot pattern */}
            <DotPattern
              color="#D4DCC8"
              rows={5}
              cols={5}
              gap={16}
              dotSize={2.5}
              style={{ bottom: 80, right: -30, zIndex: 2 }}
            />

            <motion.div
              className="relative mt-12 lg:mt-0"
              style={{ zIndex: 1 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200"
                alt="Gesundes Essen"
                loading="eager"
                className="w-full object-cover"
                style={{
                  height: 'clamp(300px, 45vw, 520px)',
                  borderRadius: '30% 70% 60% 40% / 50% 30% 70% 50%',
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              style={{ position: 'relative', zIndex: 1 }}
            >
              <p
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 14,
                  fontWeight: 300,
                  color: '#6A7A5C',
                  lineHeight: 1.75,
                  margin: 0,
                  maxWidth: 360,
                  borderLeft: '2px solid #E3EAD8',
                  paddingLeft: 16,
                }}
              >
                Ernährungscoaching, das zu deinem Leben passt — wissenschaftlich fundiert, individuell abgestimmt, alltagstauglich.
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="flex flex-wrap gap-8 mt-16 pt-8"
          style={{ borderTop: '1px solid #E3EAD8' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          {[
            { value: '500+', label: 'Klient:innen' },
            { value: '4.9', label: 'Bewertung' },
            { value: '§20 SGB V', label: 'Krankenkasse' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2.5">
              <span
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#1E2B18',
                  letterSpacing: '-0.03em',
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 12,
                  color: '#6A7A5C',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Wave divider at bottom */}
      <WaveDivider fill="#FFFFFF" />
    </section>
  );
}

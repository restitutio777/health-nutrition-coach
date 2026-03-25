import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { WaveDivider, FloatingBlob } from './OrganicShapes';

const testimonials = [
  {
    name: 'Simone',
    age: 38,
    result: '12 kg weniger in 5 Monaten, keine Heißhungerattacken mehr',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
  },
  {
    name: 'Marco',
    age: 45,
    result: 'Blutwerte normalisiert, Medikamente reduziert',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
  },
  {
    name: 'Lisa',
    age: 27,
    result: 'Essstörung überwunden, friedliches Verhältnis zum Essen',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
  },
];

function CountUp({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const startTime = performance.now();
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Results() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#1E2B18', paddingTop: 160, paddingBottom: 160 }}
    >
      {/* Wave divider at top — cream into dark */}
      <WaveDivider fill="#FAFAF6" flip />

      {/* Subtle glow blob */}
      <FloatingBlob
        color="rgba(94,122,60,0.08)"
        size={500}
        style={{ top: 100, right: -200 }}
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
                color: 'rgba(255,255,255,0.35)',
                display: 'block',
                marginBottom: 16,
              }}
            >
              Erfolgsgeschichten
            </span>
            <h2
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 600,
                color: '#FFFFFF',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              Was möglich ist
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.06)', marginBottom: 80 }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              style={{
                background: '#1E2B18',
                padding: '40px 32px',
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.1 }}
            >
              <div
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 56,
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.07)',
                  lineHeight: 0.8,
                  marginBottom: 20,
                  userSelect: 'none',
                }}
              >
                "
              </div>

              <p
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 15,
                  fontWeight: 300,
                  color: 'rgba(255,255,255,0.8)',
                  lineHeight: 1.75,
                  margin: '0 0 28px',
                }}
              >
                {t.result}
              </p>

              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  className="object-cover"
                  style={{ width: 40, height: 40, borderRadius: '50%', opacity: 0.9 }}
                />
                <div>
                  <p
                    style={{
                      fontFamily: 'Inter Tight, sans-serif',
                      fontSize: 13,
                      fontWeight: 500,
                      color: '#FFFFFF',
                      margin: 0,
                    }}
                  >
                    {t.name}, {t.age}
                  </p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, si) => (
                      <span key={si} style={{ color: '#F2A67B', fontSize: 11 }}>★</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-px"
          style={{ background: 'rgba(255,255,255,0.06)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {[
            { end: 500, suffix: '+', label: 'Klient:innen' },
            { end: 49, suffix: '/5', label: 'Ø Bewertung', special: true },
            { end: 96, suffix: '%', label: 'Weiterempfehlung' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              style={{ background: '#1E2B18', padding: '40px 32px' }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.1 }}
            >
              <p
                style={{
                  fontFamily: 'Fraunces, serif',
                  fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                  fontWeight: 600,
                  color: '#F2A67B',
                  margin: '0 0 8px',
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                }}
              >
                {stat.special ? (
                  <><CountUp end={49} />/5</>
                ) : (
                  <CountUp end={stat.end} suffix={stat.suffix} />
                )}
              </p>
              <p
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontSize: 12,
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.35)',
                  margin: 0,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave divider at bottom — dark into warm */}
      <WaveDivider fill="#FFF8F3" />
    </section>
  );
}

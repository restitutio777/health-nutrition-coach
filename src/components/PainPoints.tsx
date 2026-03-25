import { motion } from 'framer-motion';
import { FloatingBlob } from './OrganicShapes';

const items = [
  {
    num: '01',
    title: 'Du weißt eigentlich, was gesund ist — aber setzt es nicht um.',
    note: 'Wissen allein reicht nie.',
  },
  {
    num: '02',
    title: 'Diäten funktionieren. Bis sie es nicht mehr tun.',
    note: 'Der Jojo-Effekt ist kein Versagen.',
  },
  {
    num: '03',
    title: 'Du bist ständig müde, obwohl du „alles richtig" machst.',
    note: 'Der Körper kommuniziert — wir lernen zuhören.',
  },
];

export default function PainPoints() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#FFFFFF', paddingTop: 96, paddingBottom: 96 }}
    >
      {/* Subtle floating blob */}
      <FloatingBlob
        color="rgba(227,234,216,0.4)"
        size={350}
        style={{ top: -80, left: -120 }}
      />

      <div style={{ maxWidth: 1180 }} className="mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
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
              Erkennst du dich?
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
              Kennst du das?
            </h2>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col" style={{ gap: 0 }}>
            {items.map((item, i) => (
              <motion.div
                key={i}
                className="group flex gap-8 items-start"
                style={{
                  paddingTop: 32,
                  paddingBottom: 32,
                  borderBottom: '1px solid #E3EAD8',
                  cursor: 'default',
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: i * 0.1 }}
              >
                <span
                  style={{
                    fontFamily: 'Fraunces, serif',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#D4DCC8',
                    letterSpacing: '0.02em',
                    flexShrink: 0,
                    marginTop: 4,
                    transition: 'color 0.3s',
                  }}
                  className="group-hover:!text-[#5E7A3C]"
                >
                  {item.num}
                </span>
                <div className="flex flex-col" style={{ gap: 8 }}>
                  <p
                    style={{
                      fontFamily: 'Fraunces, serif',
                      fontSize: 'clamp(1.05rem, 2vw, 1.3rem)',
                      fontWeight: 600,
                      color: '#1E2B18',
                      lineHeight: 1.3,
                      margin: 0,
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      fontFamily: 'Inter Tight, sans-serif',
                      fontSize: 13,
                      fontWeight: 300,
                      color: '#6A7A5C',
                      margin: 0,
                      fontStyle: 'italic',
                    }}
                  >
                    {item.note}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 14,
                fontWeight: 400,
                color: '#6A7A5C',
                lineHeight: 1.75,
                margin: '32px 0 0',
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Wenn dir einer dieser Sätze bekannt vorkommt, bist du hier richtig.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}

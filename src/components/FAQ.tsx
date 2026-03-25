import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Brauche ich Vorkenntnisse?',
    a: 'Nein. Ich hole dich genau dort ab, wo du stehst. Ob Ernährungs-Neuling oder jemand mit jahrelanger Diäterfahrung — mein Coaching passt sich deinem Wissensstand an.',
  },
  {
    q: 'Übernimmt meine Krankenkasse die Kosten?',
    a: 'Viele gesetzliche Kassen bezuschussen zertifizierte Ernährungsberatung. Ich helfe dir bei der Antragsstellung und habe bereits hunderten Klient:innen erfolgreich dabei geholfen, Erstattungen zu erhalten.',
  },
  {
    q: 'Muss ich auf alles verzichten?',
    a: 'Im Gegenteil. Mein Ansatz ist anti-dogmatisch. Es geht um Genuss UND Gesundheit. Kein Lebensmittel ist verboten — wir schauen, wie du dich gut fühlst und trotzdem das Leben genießt.',
  },
  {
    q: 'Online oder vor Ort?',
    a: 'Beides möglich. Die meisten Klient:innen arbeiten hybrid: erste Sessions persönlich, Folge-Coachings per Video. Du entscheidest, was für dich am besten passt.',
  },
  {
    q: 'Wie schnell sehe ich Ergebnisse?',
    a: 'Erste spürbare Veränderungen — mehr Energie, besserer Schlaf, stabilere Stimmung — oft nach 2–3 Wochen. Nachhaltige, dauerhafte Ergebnisse entwickeln sich über 3+ Monate.',
  },
];

function FAQItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderBottom: '1px solid #E3EAD8' }}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left gap-6 group"
        style={{ padding: '22px 0', background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <span
          style={{
            fontFamily: 'Inter Tight, sans-serif',
            fontSize: 15,
            fontWeight: 400,
            color: isOpen ? '#1E2B18' : '#4A5040',
            transition: 'color 0.2s',
            lineHeight: 1.4,
          }}
        >
          {q}
        </span>
        <span
          style={{
            color: '#6A7A5C',
            flexShrink: 0,
            transition: 'color 0.2s',
          }}
        >
          {isOpen ? (
            <Minus style={{ width: 16, height: 16 }} />
          ) : (
            <Plus style={{ width: 16, height: 16 }} />
          )}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 14,
                fontWeight: 300,
                color: '#6A7A5C',
                lineHeight: 1.8,
                paddingBottom: 22,
                margin: 0,
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="relative"
      style={{ background: '#FAFAF6', paddingTop: 120, paddingBottom: 120 }}
    >
      <div style={{ height: 1, background: '#E3EAD8', position: 'absolute', top: 0, left: 0, right: 0 }} />

      <div style={{ maxWidth: 1180 }} className="mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <motion.div
            className="lg:col-span-4 flex flex-col"
            style={{ gap: 20 }}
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
              }}
            >
              FAQ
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
              Häufige Fragen
            </h2>
            <p
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontSize: 14,
                fontWeight: 300,
                color: '#6A7A5C',
                lineHeight: 1.8,
                margin: 0,
              }}
            >
              Noch mehr Fragen? Schreib mir — ich antworte persönlich.
            </p>
            <a
              href="#kontakt"
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontWeight: 500,
                fontSize: 13,
                color: '#5E7A3C',
                textDecoration: 'none',
                borderBottom: '1px solid #5E7A3C',
                paddingBottom: 1,
                display: 'inline-block',
                marginTop: 4,
                transition: 'color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#4C6630'; el.style.borderColor = '#4C6630'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#5E7A3C'; el.style.borderColor = '#5E7A3C'; }}
            >
              Frage stellen
            </a>
          </motion.div>

          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <div style={{ borderTop: '1px solid #E3EAD8' }}>
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  q={faq.q}
                  a={faq.a}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

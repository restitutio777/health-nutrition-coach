import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { CircleFrame, FloatingBlob, WaveDivider } from './OrganicShapes';

const recipes = [
  {
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
    title: 'Buddha Bowl mit Tahini',
    time: '15 Min',
    tag: 'Vegan',
    tagColor: '#5E7A3C',
    bgColor: '#E3EAD8',
    dotColor: '#C8D6B8',
  },
  {
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
    title: 'Süßkartoffel-Flammkuchen',
    time: '25 Min',
    tag: 'Vegetarisch',
    tagColor: '#B87040',
    bgColor: '#F2E8DC',
    dotColor: '#E8C8A8',
  },
  {
    image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600',
    title: 'Overnight Oats Deluxe',
    time: '5 Min',
    tag: 'Glutenfrei',
    tagColor: '#5E7A3C',
    bgColor: '#D4DCC8',
    dotColor: '#B8C4A8',
  },
];

export default function Recipes() {
  return (
    <section
      id="rezepte"
      className="relative overflow-hidden"
      style={{ background: '#FAFAF6', paddingTop: 140, paddingBottom: 140 }}
    >
      {/* Wave divider at top */}
      <WaveDivider fill="#FFFFFF" flip />

      {/* Floating blob */}
      <FloatingBlob
        color="rgba(94,122,60,0.04)"
        size={400}
        style={{ bottom: 50, left: -150 }}
      />

      <div style={{ maxWidth: 1180 }} className="mx-auto px-6 relative z-10">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          style={{ marginBottom: 72 }}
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
              Rezepte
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
              Aus meiner Küche
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:inline-flex items-center gap-2 group shrink-0"
            style={{
              fontFamily: 'Inter Tight, sans-serif',
              fontSize: 13,
              fontWeight: 400,
              color: '#6A7A5C',
              textDecoration: 'none',
              transition: 'color 0.2s, border-color 0.2s',
              borderBottom: '1px solid #E3EAD8',
              paddingBottom: 2,
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#1E2B18'; el.style.borderColor = '#1E2B18'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#6A7A5C'; el.style.borderColor = '#E3EAD8'; }}
          >
            Alle Rezepte
            <ArrowRight style={{ width: 14, height: 14, transition: 'transform 0.2s' }} className="group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* Tera-style circular recipe cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {recipes.map((recipe, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center text-center group cursor-pointer"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: i * 0.12 }}
            >
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <CircleFrame
                  bgColor={recipe.bgColor}
                  dotColor={recipe.dotColor}
                  size={280}
                >
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </CircleFrame>
              </motion.div>

              <div style={{ marginTop: 24 }}>
                <div className="flex items-center justify-center gap-4" style={{ marginBottom: 10 }}>
                  <span
                    style={{
                      fontFamily: 'Inter Tight, sans-serif',
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: recipe.tagColor,
                    }}
                  >
                    {recipe.tag}
                  </span>
                  <div className="flex items-center gap-1.5" style={{ color: '#6A7A5C' }}>
                    <Clock style={{ width: 12, height: 12 }} />
                    <span style={{ fontFamily: 'Inter Tight, sans-serif', fontSize: 12 }}>{recipe.time}</span>
                  </div>
                </div>
                <h3
                  style={{
                    fontFamily: 'Fraunces, serif',
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#1E2B18',
                    letterSpacing: '-0.02em',
                    margin: 0,
                    lineHeight: 1.3,
                    transition: 'color 0.2s',
                  }}
                  className="group-hover:!text-[#5E7A3C]"
                >
                  {recipe.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="sm:hidden mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2"
            style={{
              fontFamily: 'Inter Tight, sans-serif',
              fontSize: 13,
              color: '#6A7A5C',
              textDecoration: 'none',
              borderBottom: '1px solid #E3EAD8',
              paddingBottom: 2,
            }}
          >
            Alle Rezepte
            <ArrowRight style={{ width: 14, height: 14 }} />
          </a>
        </div>
      </div>
    </section>
  );
}

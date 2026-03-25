import { useState, useEffect } from 'react';
import { X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'Philosophie', href: '#philosophie' },
  { label: 'Programme', href: '#programme' },
  { label: 'Über mich', href: '#ueber-mich' },
  { label: 'Rezepte', href: '#rezepte' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="fixed top-[3px] left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(250,250,246,0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid #E3EAD8' : '1px solid transparent',
        }}
      >
        <div style={{ maxWidth: 1180 }} className="mx-auto px-6 h-[72px] flex items-center justify-between">
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 17,
              fontWeight: 600,
              color: '#1E2B18',
              letterSpacing: '-0.03em',
              textDecoration: 'none',
            }}
          >
            Marie Feldmann
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  style={{
                    fontFamily: 'Inter Tight, sans-serif',
                    fontSize: 13,
                    fontWeight: 400,
                    color: '#6A7A5C',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                    letterSpacing: '0.01em',
                  }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#1E2B18')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#6A7A5C')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="#kontakt"
              className="hidden md:inline-flex items-center"
              style={{
                fontFamily: 'Inter Tight, sans-serif',
                fontWeight: 500,
                fontSize: 13,
                color: '#5E7A3C',
                textDecoration: 'none',
                borderBottom: '1px solid #5E7A3C',
                paddingBottom: 1,
                transition: 'color 0.2s, border-color 0.2s',
                letterSpacing: '0.01em',
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#4C6630'; el.style.borderColor = '#4C6630'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = '#5E7A3C'; el.style.borderColor = '#5E7A3C'; }}
            >
              Erstberatung buchen
            </a>
            <button
              className="md:hidden w-9 h-9 flex items-center justify-center"
              style={{ color: '#1E2B18' }}
              onClick={() => setMenuOpen(true)}
              aria-label="Menü öffnen"
            >
              <Menu style={{ width: 20, height: 20 }} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col"
            style={{ background: '#FAFAF6' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between px-6 h-[72px]">
              <span style={{ fontFamily: 'Fraunces, serif', fontSize: 17, fontWeight: 600, color: '#1E2B18', letterSpacing: '-0.03em' }}>
                Marie Feldmann
              </span>
              <button
                className="w-9 h-9 flex items-center justify-center"
                style={{ color: '#1E2B18' }}
                onClick={() => setMenuOpen(false)}
              >
                <X style={{ width: 20, height: 20 }} />
              </button>
            </div>

            <div style={{ height: 1, background: '#E3EAD8' }} />

            <nav className="flex-1 flex flex-col justify-center px-6">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block"
                  style={{
                    fontFamily: 'Fraunces, serif',
                    fontSize: 'clamp(2rem, 8vw, 3rem)',
                    fontWeight: 600,
                    color: '#1E2B18',
                    borderBottom: '1px solid #E3EAD8',
                    padding: '20px 0',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#5E7A3C')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#1E2B18')}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="px-6 pb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.38, duration: 0.3 }}
            >
              <a
                href="#kontakt"
                onClick={() => setMenuOpen(false)}
                className="block text-center py-4 text-white"
                style={{
                  fontFamily: 'Inter Tight, sans-serif',
                  fontWeight: 500,
                  background: '#5E7A3C',
                  fontSize: 15,
                  textDecoration: 'none',
                }}
              >
                Kostenlose Erstberatung buchen
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Menu, Phone, X } from 'lucide-react';
import { COPY, Language, SHOWROOM_INFO } from '../data/showroomData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  lang: Language;
  onBookVisit: () => void;
}

export function Navbar({ lang, onBookVisit }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = COPY[lang].nav;

  const navLinks = [
    { label: t.inventory, href: '#inventory' },
    { label: t.services, href: '#services' },
    { label: t.financing, href: '#financing' },
    { label: t.about, href: '#about' },
    { label: t.contact, href: '#contact' },
  ];

  const handleMobileBook = () => {
    setMobileMenuOpen(false);
    onBookVisit();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0D0F12]/95 backdrop-blur-md border-b border-white/10">
      {/* Compact 52px on mobile (staying within 15% aggregate sticky cap with bottom dock), 64px on desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[52px] md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark + Wordmark (single link element) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-white/90 transition-colors"
        >
          <BrandLogo size="sm" ring="dark" />
          <span>{SHOWROOM_INFO.brandName}</span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#9E1B24] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (+ mobile drawer toggle on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBookVisit}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#9E1B24] hover:bg-[#7F151C] active:scale-[0.98] rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
          >
            {t.bookVisit}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-neutral-200 hover:text-white rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#111419] border-t border-white/10 px-4 pt-3 pb-6 shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-white/8">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[48px] flex items-center justify-between px-2 text-base font-medium text-neutral-100 active:bg-white/5 transition-colors"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
              <button
                type="button"
                onClick={handleMobileBook}
                className="w-full min-h-[48px] py-3 px-4 text-sm font-semibold text-white bg-[#9E1B24] hover:bg-[#7F151C] active:scale-[0.98] rounded-xl transition-all"
              >
                {t.bookVisit}
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${SHOWROOM_INFO.phoneRaw}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-mono font-medium text-neutral-100 bg-white/8 rounded-xl"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D65A63]" />
                  <span>{lang === 'bn' ? 'কল করুন' : 'Call Now'}</span>
                </a>

                <a
                  href={SHOWROOM_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-neutral-100 bg-white/8 rounded-xl"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

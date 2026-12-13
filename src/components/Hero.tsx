import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { COPY, Language, SHOWROOM_INFO } from '../data/showroomData';

interface HeroProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onPreorderClick: () => void;
}

export function Hero({ lang, onLanguageChange, onPreorderClick }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const t = COPY[lang].hero;

  const keyHighlights =
    lang === 'bn'
      ? [
          { value: 'Grade 4.5–5.0', label: 'ভেরিফায়েড জাপান অকশন স্টক' },
          { value: '৪৫–৬০ দিন', label: 'সরাসরি জাপান প্রি-অর্ডার ডেলিভারি' },
          { value: 'সর্বোচ্চ ৭০%', label: 'ব্যাংক অটো লোন প্রসেসিং সুবিধা' },
          { value: '১০০% আসল', label: 'চেসিস ও মাইলেজ যাচাই নিশ্চয়তা' },
        ]
      : [
          { value: 'Grade 4.5–5.0', label: 'Verified Japan Auction Stock' },
          { value: '45–60 Days', label: 'Direct Japan Pre-Order Delivery' },
          { value: 'Up to 70%', label: 'Bank Auto Financing Support' },
          { value: '100% True', label: 'Chassis & Mileage Verification' },
        ];

  return (
    <section id="top" className="relative bg-[#0D0F12] text-white overflow-hidden">
      {/* Main Architectural Hero Canvas */}
      <div className="relative min-h-[500px] sm:min-h-[580px] lg:min-h-[650px] flex items-end">
        {!imageError ? (
          <img
            src={SHOWROOM_INFO.heroImage}
            alt="Classic Autos BD architectural luxury vehicle showroom at twilight"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#171A20] via-[#0D0F12] to-[#1D1316]"
          />
        )}

        {/* Measured multi-layer contrast scrim for outdoor mobile daylight legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0F12]/95 via-[#0D0F12]/70 to-[#0D0F12]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-[#0D0F12]/40 to-transparent"
        />

        {/* Hero Copy Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16 lg:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            {/* Mobile-accessible Language Switcher right in hero utility row on mobile, and bottom bar on desktop */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="text-xs sm:text-sm font-medium text-neutral-300 tracking-wide">
                {t.locationTag}
              </p>

              <div className="sm:hidden inline-flex items-center gap-0.5 p-0.5 bg-white/10 border border-white/15 rounded-lg backdrop-blur-xs">
                <button
                  type="button"
                  onClick={() => onLanguageChange('en')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    lang === 'en' ? 'bg-white text-[#111317]' : 'text-neutral-200'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange('bn')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    lang === 'bn' ? 'bg-white text-[#111317]' : 'text-neutral-200'
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>

            <h1
              className="font-display font-semibold text-white tracking-tight text-balance leading-[1.08]"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.75rem)' }}
            >
              {t.headline}
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-neutral-200 leading-relaxed max-w-xl tracking-[0.01em]">
              {t.subheadline}
            </p>

            {/* Touch-ergonomic full-width mobile CTAs, inline on sm+ */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <a
                href="#inventory"
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#9E1B24] hover:bg-[#7F151C] active:scale-[0.98] rounded-lg sm:rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onPreorderClick}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-neutral-100 hover:text-white bg-white/5 sm:bg-transparent border border-white/25 hover:border-white/50 active:scale-[0.98] rounded-lg sm:rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
              >
                {t.secondaryCta}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Architectural 4-Column Proof & Key Specs Strip (2x2 on mobile, 4-col on desktop) */}
      <div className="relative z-10 border-t border-white/10 bg-[#12151A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {keyHighlights.map((item, idx) => (
              <div
                key={item.value}
                className={`py-4 sm:py-5 ${idx % 2 === 1 ? 'pl-4 sm:pl-6 lg:pl-6' : 'pr-4 sm:pr-6'} ${
                  idx > 0 ? 'lg:pl-6' : 'lg:pl-0'
                }`}
              >
                <dt className="font-mono text-base sm:text-lg font-semibold text-white tabular-nums">
                  {item.value}
                </dt>
                <dd className="mt-1 text-xs text-neutral-400 leading-snug">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Showroom Location & Language Utility Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0D0F12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 text-xs sm:text-sm text-neutral-300">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-2 text-neutral-200">
              <MapPin className="w-4 h-4 text-[#C9404A] shrink-0" />
              <span>{SHOWROOM_INFO.shortAddress[lang]}</span>
            </span>

            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              ·
            </span>

            <a
              href={`tel:${SHOWROOM_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 font-mono tabular-nums text-neutral-200 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C9404A] shrink-0" />
              <span>{SHOWROOM_INFO.phoneDisplay}</span>
            </a>

            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              ·
            </span>

            <a
              href={SHOWROOM_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-white transition-colors underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              <span>{t.facebookCta}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          {/* Desktop/Tablet Language Toggle */}
          <div className="hidden sm:flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-md self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-white text-[#111317]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                lang === 'bn'
                  ? 'bg-white text-[#111317]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

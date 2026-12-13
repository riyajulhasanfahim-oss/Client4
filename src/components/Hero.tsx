import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  COPY,
  Language,
  SHOWROOM_INFO,
  VEHICLES,
  Vehicle,
  formatBdt,
  formatBdtLakh,
} from '../data/showroomData';
import { BrandLogo } from './BrandLogo';

interface HeroProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onPreorderClick: () => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export function Hero({
  lang,
  onLanguageChange,
  onPreorderClick,
  onSelectVehicle,
}: HeroProps) {
  const [bgError, setBgError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = COPY[lang].hero;

  const activeCar = VEHICLES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % VEHICLES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + VEHICLES.length) % VEHICLES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % VEHICLES.length);
  };

  return (
    <section id="top" className="relative bg-[#0D0F12] text-white overflow-hidden">
      {/* Architectural Showroom Backdrop with Visible Glass & Parked Luxury Cars Behind */}
      <div className="relative">
        {!bgError ? (
          <img
            src={SHOWROOM_INFO.heroImage}
            alt="Classic Autos BD luxury automotive showroom floor with parked vehicles"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onError={() => setBgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-55 sm:opacity-65"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#171A20] via-[#0D0F12] to-[#1D1316]"
          />
        )}

        {/* Sculpted architectural scrim: keeps the showroom & background cars visibly illuminated while preserving >7:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0F12]/90 via-[#0D0F12]/62 to-[#0D0F12]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D0F12] via-[#0D0F12]/25 to-[#0D0F12]/50"
        />

        {/* Above-the-Fold Showroom Stage Grid (Fits First Viewport Without Scrolling) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 sm:pt-10 sm:pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10 items-center">
            {/* Left Column: Official CA Brand Crest, Headline & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <BrandLogo size="md" ring="crimson" className="shadow-lg shadow-black/50" />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-white tracking-wide truncate">
                      {SHOWROOM_INFO.brandName}
                    </p>
                    <p className="text-xs text-neutral-300 truncate">{t.locationTag}</p>
                  </div>
                </div>

                {/* Compact Mobile Language Switch */}
                <div className="sm:hidden inline-flex items-center gap-0.5 p-0.5 bg-black/45 border border-white/15 rounded-lg backdrop-blur-md shrink-0">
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
                className="font-display font-semibold text-white tracking-tight text-balance leading-[1.1]"
                style={{ fontSize: 'clamp(1.65rem, 3.6vw, 3.25rem)' }}
              >
                {t.headline}
              </h1>

              <p className="hidden sm:block mt-3.5 text-sm sm:text-base text-neutral-200 leading-relaxed max-w-lg tracking-[0.01em]">
                {t.subheadline}
              </p>

              <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#inventory"
                  className="min-h-[44px] sm:min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white bg-[#9E1B24] hover:bg-[#7F151C] active:scale-[0.98] rounded-lg sm:rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onPreorderClick}
                  className="min-h-[44px] sm:min-h-[46px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-neutral-100 hover:text-white bg-black/35 backdrop-blur-xs border border-white/25 hover:border-white/50 active:scale-[0.98] rounded-lg sm:rounded-md transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  {t.secondaryCta}
                </button>
              </div>
            </motion.div>

            {/* Right Column: Live Interactive Showroom Floor — Browse Cars Immediately Without Scrolling */}
            <div
              className="lg:col-span-7"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
            >
              <div className="bg-[#111419]/88 backdrop-blur-md border border-white/15 rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
                {/* Showroom Floor Top Bar */}
                <div className="px-4 sm:px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-neutral-300 min-w-0">
                    <span className="font-semibold text-white whitespace-nowrap">
                      {lang === 'bn' ? 'লাইভ শোরুম ফ্লোর' : 'Showroom Floor'}
                    </span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-neutral-300 whitespace-nowrap">
                      0{activeIndex + 1} / 0{VEHICLES.length}
                    </span>
                    <span aria-hidden="true" className="hidden sm:inline text-white/30">
                      ·
                    </span>
                    <span className="hidden sm:inline text-neutral-400 truncate">
                      {activeCar.availability[lang]}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous showroom vehicle"
                      className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next showroom vehicle"
                      className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Active Vehicle Spotlight Stage */}
                <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(activeCar)}
                    aria-label={`Inspect ${activeCar.year} ${activeCar.make} ${activeCar.model}`}
                    className="sm:col-span-7 relative aspect-[16/10] sm:aspect-[4/3] w-full bg-[#1C2027] overflow-hidden text-left group"
                  >
                    <AnimatePresence initial={false} mode="wait">
                      <motion.img
                        key={activeCar.id}
                        src={activeCar.image}
                        alt={activeCar.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </AnimatePresence>
                  </button>

                  {/* Contiguous Active Vehicle Specs & Instant Inspect CTA */}
                  <div className="sm:col-span-5 p-4 sm:p-5 flex flex-col justify-between gap-4 border-t sm:border-t-0 sm:border-l border-white/10">
                    <div>
                      <p className="text-xs text-neutral-400 font-medium">
                        {activeCar.year} · {activeCar.fuel} ·{' '}
                        <span className="font-mono tabular-nums text-neutral-200">
                          Grade {activeCar.auctionGrade}/{activeCar.interiorGrade}
                        </span>
                      </p>

                      <h2 className="mt-1.5 font-display text-lg sm:text-xl font-semibold text-white tracking-tight leading-snug">
                        {activeCar.make} {activeCar.model}
                      </h2>
                      <p className="text-xs text-neutral-400 mt-0.5">{activeCar.trim}</p>

                      <dl className="mt-4 pt-3.5 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <dt className="text-neutral-400">Engine</dt>
                          <dd className="mt-0.5 font-mono text-neutral-100 tabular-nums">
                            {activeCar.engineCc} cc
                          </dd>
                        </div>
                        <div>
                          <dt className="text-neutral-400">Mileage</dt>
                          <dd className="mt-0.5 font-mono text-neutral-100 tabular-nums">
                            {activeCar.mileageKm.toLocaleString()} km
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="pt-3.5 border-t border-white/10">
                      <p className="font-mono text-lg sm:text-xl font-semibold text-white tabular-nums leading-none">
                        {formatBdt(activeCar.priceBdt)}
                      </p>
                      <p className="mt-1 text-[11px] text-neutral-400 tabular-nums">
                        {formatBdtLakh(activeCar.priceBdt, lang)}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectVehicle(activeCar)}
                        className="mt-3.5 w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#9E1B24] hover:bg-[#7F151C] active:scale-[0.98] rounded-lg transition-all whitespace-nowrap"
                      >
                        <span>{lang === 'bn' ? 'গাড়িটি বিস্তারিত দেখুন' : 'Inspect Vehicle'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Instant 5-Car Showroom Thumbnail Selector Strip (Tap Any Car Immediately!) */}
                <div className="p-2.5 sm:p-3 bg-[#0A0C0F]/80 border-t border-white/10">
                  <div
                    role="tablist"
                    aria-label="Select featured showroom vehicle"
                    className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x"
                  >
                    {VEHICLES.map((car, index) => {
                      const isActive = index === activeIndex;
                      return (
                        <button
                          key={car.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setIsPaused(true);
                            setActiveIndex(index);
                          }}
                          className={`snap-start min-w-[132px] sm:min-w-0 sm:flex-1 flex items-center gap-2.5 p-1.5 rounded-xl border text-left transition-all duration-150 shrink-0 ${
                            isActive
                              ? 'bg-white/12 border-[#9E1B24] text-white'
                              : 'bg-white/[0.03] border-white/10 text-neutral-400 hover:bg-white/[0.07] hover:text-neutral-200'
                          }`}
                        >
                          <img
                            src={car.image}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            loading={index === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="w-11 h-8 rounded-md object-cover shrink-0 bg-[#1C2027]"
                          />
                          <div className="min-w-0">
                            <p className="text-[11px] font-semibold truncate text-inherit leading-tight">
                              {car.model}
                            </p>
                            <p className="text-[10px] font-mono tabular-nums text-neutral-400 truncate mt-0.5">
                              {car.year} · {car.auctionGrade}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Showroom Location, Hotline & Language Utility Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0A0C0F]">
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

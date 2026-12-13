import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Bookmark, Car, Search } from 'lucide-react';
import {
  COPY,
  FuelFilter,
  Language,
  Vehicle,
  VehicleCategory,
  VEHICLES,
  formatBdt,
  formatBdtLakh,
} from '../data/showroomData';
import { BrandLogo } from './BrandLogo';

interface InventorySectionProps {
  lang: Language;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onRequestPreorder: () => void;
}

export function InventorySection({
  lang,
  savedIds,
  onToggleSave,
  onSelectVehicle,
  onRequestPreorder,
}: InventorySectionProps) {
  const [category, setCategory] = useState<VehicleCategory>('all');
  const [fuel, setFuel] = useState<FuelFilter>('all');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const t = COPY[lang].inventory;

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VEHICLES.filter((car) => {
      if (showSavedOnly && !savedIds.includes(car.id)) return false;
      if (category !== 'all' && car.category !== category) return false;
      if (fuel !== 'all' && car.fuel !== fuel) return false;
      if (q) {
        const haystack =
          `${car.make} ${car.model} ${car.trim} ${car.year} ${car.chassisCode} ${car.exteriorColor}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [category, fuel, query, showSavedOnly, savedIds]);

  const categoryTabs: { id: VehicleCategory; label: string }[] = [
    { id: 'all', label: t.allCategories },
    { id: 'suv', label: t.suv },
    { id: 'sedan', label: t.sedan },
    { id: 'mpv', label: t.mpv },
  ];

  const fuelTabs: { id: FuelFilter; label: string }[] = [
    { id: 'all', label: t.allFuel },
    { id: 'Hybrid', label: t.hybrid },
    { id: 'Octane', label: t.octane },
  ];

  const handleReset = () => {
    setCategory('all');
    setFuel('all');
    setShowSavedOnly(false);
    setQuery('');
  };

  return (
    <section id="inventory" className="py-16 sm:py-20 lg:py-28 bg-[#F7F7F5] scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 sm:pb-10 border-b border-[#E4E4E0]">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#9E1B24] mb-2">{t.kicker}</p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111317] text-balance">
              {t.title}
            </h2>
            <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Touch-sized Search Input (16px text on mobile prevents iOS zoom) */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#525866] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full min-h-[46px] pl-10 pr-4 py-2.5 text-base sm:text-sm bg-white border border-[#E4E4E0] rounded-xl sm:rounded-md text-[#111317] placeholder:text-[#787F8C] focus:border-[#111317] focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Horizontally Scrollable Mobile Filter Strip (Single-Row Touch Targets >= 44px) */}
        <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            <div
              role="group"
              aria-label="Filter by vehicle category"
              className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-xl shrink-0"
            >
              {categoryTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setShowSavedOnly(false);
                    setCategory(tab.id);
                  }}
                  className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    !showSavedOnly && category === tab.id
                      ? 'bg-white text-[#111317] shadow-xs'
                      : 'text-[#525866] hover:text-[#111317]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {savedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setShowSavedOnly((prev) => !prev)}
                className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
                  showSavedOnly
                    ? 'bg-[#9E1B24] text-white border-[#9E1B24]'
                    : 'bg-white text-[#111317] border-[#E4E4E0] hover:border-[#111317]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 fill-current" />
                <span>
                  {lang === 'bn' ? 'সংরক্ষিত' : 'Shortlist'} ({savedIds.length})
                </span>
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter by fuel type"
            className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-xl self-start shrink-0"
          >
            {fuelTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFuel(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  fuel === tab.id
                    ? 'bg-white text-[#111317] shadow-xs'
                    : 'text-[#525866] hover:text-[#111317]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="mt-10 bg-white border border-[#E4E4E0] rounded-2xl p-8 sm:p-10 text-center">
            <h3 className="font-display text-xl font-semibold text-[#111317]">{t.emptyTitle}</h3>
            <p className="mt-2 text-sm text-[#525866] max-w-md mx-auto">{t.emptyDesc}</p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#111317] bg-[#F7F7F5] border border-[#E4E4E0] hover:bg-[#ECECE8] rounded-lg transition-colors"
              >
                {t.resetFilters}
              </button>
              <button
                type="button"
                onClick={onRequestPreorder}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#9E1B24] hover:bg-[#7F151C] rounded-lg transition-colors"
              >
                {t.preorderCardCta}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredVehicles.map((car) => {
              const hasFailed = failedImages[car.id];
              const isSaved = savedIds.includes(car.id);

              return (
                <motion.article
                  key={car.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onSelectVehicle(car)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectVehicle(car);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${car.year} ${car.make} ${car.model} — ${formatBdt(car.priceBdt)}`}
                  className="group relative flex flex-col bg-white border border-[#E4E4E0] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C2C2BC] active:scale-[0.99] focus-visible:outline-[#9E1B24]"
                >
                  {/* Uniform 4:3 Studio Image Slot */}
                  <div className="relative aspect-[4/3] w-full bg-[#E8E9EB] overflow-hidden">
                    {!hasFailed ? (
                      <img
                        src={car.image}
                        alt={car.imageAlt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [car.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#ECECE8] to-[#DFDFE3] text-[#525866] p-6 text-center">
                        <Car className="w-10 h-10 mb-2 opacity-60" />
                        <span className="font-display font-medium text-sm text-[#111317]">
                          {car.make} {car.model}
                        </span>
                      </div>
                    )}

                    {/* Shortlist Bookmark Action Button (44px touch target) */}
                    <button
                      type="button"
                      aria-label={
                        isSaved
                          ? `Remove ${car.make} ${car.model} from shortlist`
                          : `Save ${car.make} ${car.model} to shortlist`
                      }
                      aria-pressed={isSaved}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(car.id);
                      }}
                      className={`absolute top-2.5 right-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl backdrop-blur-md transition-colors ${
                        isSaved
                          ? 'bg-[#9E1B24] text-white'
                          : 'bg-white/85 text-[#111317] hover:bg-white'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Clean Card Body — Zero Pill Enclosures */}
                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-[#525866] font-medium">
                      <span>{car.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.fuel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Grade {car.auctionGrade}/{car.interiorGrade}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[#111317] tracking-tight group-hover:text-[#9E1B24] transition-colors">
                      {car.make} {car.model}
                    </h3>

                    <p className="mt-0.5 text-sm text-[#525866]">{car.trim}</p>

                    {/* Key Technical Line */}
                    <div className="mt-4 pt-3.5 border-t border-[#ECECE8] flex items-center justify-between text-xs text-[#525866] font-mono tabular-nums">
                      <span>{car.engineCc.toLocaleString()} cc</span>
                      <span aria-hidden="true" className="text-[#D4D4CE]">
                        /
                      </span>
                      <span>{car.mileageKm.toLocaleString()} km</span>
                      <span aria-hidden="true" className="text-[#D4D4CE]">
                        /
                      </span>
                      <span>{car.auctionHouse}</span>
                    </div>

                    {/* Price & Action Footer */}
                    <div className="mt-4 pt-4 border-t border-[#ECECE8] flex items-end justify-between gap-3">
                      <div>
                        <span className="block font-mono text-lg font-semibold text-[#111317] tabular-nums leading-none">
                          {formatBdt(car.priceBdt)}
                        </span>
                        <span className="mt-1 block text-[11px] font-medium text-[#525866] tabular-nums">
                          {formatBdtLakh(car.priceBdt, lang)}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E1B24] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0 pb-0.5">
                        <span>{t.viewDetails}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}

            {/* Intentional Typographic 6th Card: Direct Japan Pre-Order */}
            <div className="flex flex-col justify-between bg-[#0D0F12] text-white border border-[#232730] rounded-2xl p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <BrandLogo size="sm" ring="crimson" />
                  <p className="text-xs font-medium text-[#D65A63] tracking-wide">
                    {t.preorderCardKicker}
                  </p>
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white text-balance leading-snug">
                  {t.preorderCardTitle}
                </h3>
                <p className="mt-3.5 text-sm text-neutral-300 leading-relaxed">
                  {t.preorderCardDesc}
                </p>

                <dl className="mt-6 pt-5 border-t border-white/10 space-y-3 text-xs text-neutral-300">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Japan Auctions</dt>
                    <dd className="font-mono text-neutral-100">USS · TAA · JU · Honda AA</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Delivery Window</dt>
                    <dd className="font-mono tabular-nums text-neutral-100">45 – 60 Days</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-neutral-400">Popular Imports</dt>
                    <dd className="text-neutral-100 text-right">Premio · Corolla Cross · RAV4</dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={onRequestPreorder}
                className="mt-7 w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#9E1B24] hover:bg-[#7F151C] active:scale-[0.98] rounded-xl sm:rounded-md transition-all whitespace-nowrap"
              >
                <span>{t.preorderCardCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

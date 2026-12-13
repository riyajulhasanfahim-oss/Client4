import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bookmark, Calculator, Car, Check, Phone, ShieldCheck, X } from 'lucide-react';
import {
  Language,
  SHOWROOM_INFO,
  Vehicle,
  formatBdt,
  formatBdtLakh,
} from '../data/showroomData';
import { BrandLogo } from './BrandLogo';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  lang: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onBookViewing: (vehicle: Vehicle) => void;
  onCalculateEmi: (vehicle: Vehicle) => void;
}

type MobileTab = 'overview' | 'specs' | 'equipment';

export function VehicleDetailModal({
  vehicle,
  lang,
  isSaved,
  onToggleSave,
  onClose,
  onBookViewing,
  onCalculateEmi,
}: VehicleDetailModalProps) {
  const [imgError, setImgError] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('overview');

  useEffect(() => {
    setImgError(false);
    setMobileTab('overview');
  }, [vehicle?.id]);

  useEffect(() => {
    if (!vehicle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [vehicle, onClose]);

  // Quick reference EMI at 30% down, 12.5% APR, 60 months
  const estEmi = vehicle
    ? (() => {
        const principal = vehicle.priceBdt * 0.7;
        const monthlyRate = 12.5 / 12 / 100;
        const months = 60;
        return (
          (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1)
        );
      })()
    : 0;

  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vehicle-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6 bg-[#0D0F12]/75 backdrop-blur-xs"
          onClick={onClose}
        >
          {/* Mobile Bottom Sheet (rounded-t-3xl) transitioning to Centered Desktop Dialog (rounded-2xl) */}
          <motion.div
            initial={{ y: 40, opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl bg-white rounded-t-3xl md:rounded-2xl border border-[#E4E4E0] overflow-hidden max-h-[92dvh] md:max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle Affordance */}
            <div className="md:hidden pt-2.5 pb-1 flex justify-center bg-[#F7F7F5] shrink-0">
              <div className="w-10 h-1.5 rounded-full bg-[#D0D0CA]" />
            </div>

            {/* Header Bar */}
            <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-3.5 sm:py-4 border-b border-[#E4E4E0] bg-[#F7F7F5] shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#525866] truncate">
                  {vehicle.categoryLabel[lang]} · {vehicle.availability[lang]}
                </p>
                <h3
                  id="vehicle-modal-title"
                  className="font-display text-base sm:text-xl font-semibold text-[#111317] truncate"
                >
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h3>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleSave(vehicle.id)}
                  aria-label={isSaved ? 'Remove from shortlist' : 'Save to shortlist'}
                  aria-pressed={isSaved}
                  className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl transition-colors ${
                    isSaved
                      ? 'text-[#9E1B24] bg-[#9E1B24]/10'
                      : 'text-[#525866] hover:text-[#111317] hover:bg-[#ECECE8]'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close vehicle details"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-[#525866] hover:text-[#111317] hover:bg-[#ECECE8] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Studio Media & Desktop Auction Sheet */}
              <div className="lg:col-span-6 p-4 sm:p-6 bg-[#F7F7F5]/60 lg:border-r border-[#E4E4E0] flex flex-col gap-5">
                <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#E8E9EB]">
                  {!imgError ? (
                    <img
                      src={vehicle.image}
                      alt={vehicle.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-[#525866]">
                      <Car className="w-12 h-12 mb-2 opacity-50" />
                      <span className="text-sm font-medium">{vehicle.model}</span>
                    </div>
                  )}
                </div>

                {/* Mobile Price & Segmented Section Tabs (reduces mobile scroll fatigue) */}
                <div className="lg:hidden">
                  <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#E4E4E0]">
                    <div>
                      <p className="font-mono text-2xl font-semibold text-[#111317] tabular-nums">
                        {formatBdt(vehicle.priceBdt)}
                      </p>
                      <p className="text-xs text-[#525866] mt-0.5 tabular-nums">
                        {formatBdtLakh(vehicle.priceBdt, lang)} · Est. {formatBdt(estEmi)}/mo
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#9E1B24] tabular-nums">
                      Grade {vehicle.auctionGrade}/{vehicle.interiorGrade}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-1 p-1 bg-[#ECECE8] rounded-xl">
                    {(
                      [
                        { id: 'overview', label: lang === 'bn' ? 'সংক্ষিপ্ত' : 'Overview' },
                        { id: 'specs', label: lang === 'bn' ? 'অকশন ও স্পেক' : 'Specs' },
                        { id: 'equipment', label: lang === 'bn' ? 'ফিচার' : 'Features' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setMobileTab(tab.id)}
                        className={`min-h-[40px] px-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                          mobileTab === tab.id
                            ? 'bg-white text-[#111317] shadow-xs'
                            : 'text-[#525866]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Verified Auction Sheet Summary (always visible on lg+, shown under 'specs' on mobile) */}
                <div
                  className={`${
                    mobileTab === 'specs' ? 'block' : 'hidden lg:block'
                  } bg-white border border-[#E4E4E0] rounded-xl p-5`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#111317]">
                      <ShieldCheck className="w-4 h-4 text-[#9E1B24] shrink-0" />
                      <span>
                        {lang === 'bn'
                          ? 'জাপান অকশন ভেরিফিকেশন রিপোর্ট'
                          : 'Verified Japanese Auction Record'}
                      </span>
                    </div>
                    <BrandLogo size="sm" ring="light" />
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                    <div>
                      <dt className="text-xs text-[#525866]">
                        {lang === 'bn' ? 'অকশন গ্রেড' : 'Auction Grade'}
                      </dt>
                      <dd className="mt-0.5 font-mono font-semibold text-[#111317] tabular-nums">
                        {vehicle.auctionGrade} / Interior {vehicle.interiorGrade}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866]">
                        {lang === 'bn' ? 'অকশন হাউস' : 'Auction House'}
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#111317]">{vehicle.auctionHouse}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866]">
                        {lang === 'bn' ? 'চেসিস কোড' : 'Chassis Prefix'}
                      </dt>
                      <dd className="mt-0.5 font-mono text-[#111317] tabular-nums">
                        {vehicle.chassisCode}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866]">
                        {lang === 'bn' ? 'সত্যিকারের মাইলেজ' : 'Verified Mileage'}
                      </dt>
                      <dd className="mt-0.5 font-mono text-[#111317] tabular-nums">
                        {vehicle.mileageKm.toLocaleString()} km
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Right Column: Contiguous Pricing, Specs & Desktop Actions */}
              <div className="lg:col-span-6 p-4 sm:p-6 pt-2 lg:pt-6 flex flex-col justify-between gap-6">
                <div>
                  {/* Desktop Price Header & Summary */}
                  <div
                    className={`${
                      mobileTab === 'overview' ? 'block' : 'hidden lg:block'
                    } pb-5 lg:border-b border-[#ECECE8]`}
                  >
                    <div className="hidden lg:block">
                      <p className="text-xs font-medium text-[#525866]">
                        {lang === 'bn'
                          ? 'শোরুম বিক্রয় মূল্য (টাকা)'
                          : 'Showroom Asking Price (BDT)'}
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#111317] tabular-nums">
                          {formatBdt(vehicle.priceBdt)}
                        </p>
                        <p className="text-xs text-[#525866] font-mono tabular-nums">
                          Est. {formatBdt(estEmi)}/mo
                        </p>
                      </div>
                    </div>

                    <p className="lg:mt-3 text-sm text-[#525866] leading-relaxed">
                      {vehicle.summary[lang]}
                    </p>

                    <div className="mt-4 lg:hidden">
                      <button
                        type="button"
                        onClick={() => onCalculateEmi(vehicle)}
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#111317] bg-[#F7F7F5] border border-[#E4E4E0] rounded-xl"
                      >
                        <Calculator className="w-4 h-4 text-[#9E1B24]" />
                        <span>
                          {lang === 'bn'
                            ? 'কাস্টম ইএমআই ক্যালকুলেটর খুলুন'
                            : 'Customize Bank EMI Plan'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Technical Specs Grid */}
                  <dl
                    className={`${
                      mobileTab === 'specs' ? 'grid' : 'hidden lg:grid'
                    } lg:mt-5 grid-cols-2 gap-x-6 gap-y-3 text-sm pb-5 lg:border-b border-[#ECECE8]`}
                  >
                    <div>
                      <dt className="text-xs text-[#525866]">Engine / Fuel</dt>
                      <dd className="mt-0.5 font-medium text-[#111317] font-mono tabular-nums">
                        {vehicle.engineCc} cc · {vehicle.fuel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866]">Transmission</dt>
                      <dd className="mt-0.5 font-medium text-[#111317]">{vehicle.transmission}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866]">Exterior Color</dt>
                      <dd className="mt-0.5 font-medium text-[#111317]">
                        {vehicle.exteriorColor}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#525866]">Interior</dt>
                      <dd className="mt-0.5 font-medium text-[#111317]">
                        {vehicle.interiorColor}
                      </dd>
                    </div>
                  </dl>

                  {/* Key Highlights */}
                  <div
                    className={`${
                      mobileTab === 'equipment' ? 'block' : 'hidden lg:block'
                    } lg:mt-5 pb-4 lg:pb-0`}
                  >
                    <h4 className="text-xs font-semibold text-[#525866] tracking-wide mb-3">
                      {lang === 'bn' ? 'প্রধান ফিচারসমূহ' : 'Notable Equipment'}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#111317]">
                      {vehicle.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#9E1B24] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Desktop Action Cluster */}
                <div className="hidden lg:flex pt-5 border-t border-[#ECECE8] flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => onBookViewing(vehicle)}
                    className="w-full py-3.5 px-6 text-sm font-semibold text-white bg-[#9E1B24] hover:bg-[#7F151C] rounded-md transition-colors"
                  >
                    {lang === 'bn'
                      ? 'এই গাড়িটি দেখার জন্য অ্যাপয়েন্টমেন্ট নিন'
                      : 'Schedule Showroom Viewing for This Car'}
                  </button>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => onCalculateEmi(vehicle)}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#111317] bg-[#F7F7F5] hover:bg-[#ECECE8] border border-[#E4E4E0] rounded-md transition-colors whitespace-nowrap"
                    >
                      <Calculator className="w-4 h-4" />
                      <span>{lang === 'bn' ? 'কাস্টম ইএমআই দেখুন' : 'Customize Auto Loan'}</span>
                    </button>

                    <a
                      href={`tel:${SHOWROOM_INFO.phoneRaw}`}
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-[#111317] bg-white hover:bg-[#F7F7F5] border border-[#E4E4E0] rounded-md transition-colors font-mono tabular-nums whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#9E1B24]" />
                      <span>{SHOWROOM_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Pinned Thumb-Zone Action Bar for Mobile/Tablet Bottom Sheet */}
            <div className="lg:hidden shrink-0 border-t border-[#E4E4E0] bg-white px-4 py-3 pb-safe flex items-center gap-2.5">
              <a
                href={`tel:${SHOWROOM_INFO.phoneRaw}`}
                aria-label="Call Classic Autos BD"
                className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-xl border border-[#E4E4E0] bg-[#F7F7F5] text-[#111317] active:bg-[#ECECE8] shrink-0"
              >
                <Phone className="w-5 h-5 text-[#9E1B24]" />
              </a>

              <button
                type="button"
                onClick={() => onBookViewing(vehicle)}
                className="flex-1 min-h-[48px] px-4 py-3 text-sm font-semibold text-white bg-[#9E1B24] active:bg-[#7F151C] rounded-xl transition-colors whitespace-nowrap"
              >
                {lang === 'bn' ? 'ভিজিট বুক করুন' : 'Book Showroom Viewing'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Calculator, CalendarCheck, Car, Phone } from 'lucide-react';
import { Language, SHOWROOM_INFO } from '../data/showroomData';

interface MobileBottomBarProps {
  lang: Language;
  savedCount: number;
  onBookVisit: () => void;
}

export function MobileBottomBar({
  lang,
  savedCount,
  onBookVisit,
}: MobileBottomBarProps) {
  return (
    <nav
      aria-label="Mobile Quick Actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0D0F12]/95 backdrop-blur-md border-t border-white/12 pb-safe"
    >
      {/* Compact 56px height keeps top (52px) + bottom (56px) = 108px (<15% mobile sticky cap) */}
      <div className="grid grid-cols-4 h-14 items-center">
        <a
          href="#inventory"
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-neutral-300 active:text-white transition-colors"
        >
          <span className="relative">
            <Car className="w-5 h-5" />
            {savedCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 flex items-center justify-center text-[10px] font-mono font-semibold text-white bg-[#9E1B24] rounded-full tabular-nums">
                {savedCount}
              </span>
            )}
          </span>
          <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
            {lang === 'bn' ? 'গাড়ি' : 'Stock'}
          </span>
        </a>

        <a
          href="#financing"
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-neutral-300 active:text-white transition-colors"
        >
          <Calculator className="w-5 h-5" />
          <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
            {lang === 'bn' ? 'ইএমআই' : 'EMI'}
          </span>
        </a>

        <a
          href={`tel:${SHOWROOM_INFO.phoneRaw}`}
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-neutral-300 active:text-white transition-colors"
        >
          <Phone className="w-5 h-5 text-[#D65A63]" />
          <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
            {lang === 'bn' ? 'কল' : 'Call'}
          </span>
        </a>

        <button
          type="button"
          onClick={onBookVisit}
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-white bg-[#9E1B24] active:bg-[#7F151C] h-full transition-colors"
        >
          <CalendarCheck className="w-5 h-5" />
          <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
            {lang === 'bn' ? 'বুক ভিজিট' : 'Book'}
          </span>
        </button>
      </div>
    </nav>
  );
}

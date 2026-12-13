import { ExternalLink, RotateCcw } from 'lucide-react';
import { COPY, Language, SHOWROOM_INFO } from '../data/showroomData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  onReplayIntro: () => void;
}

export function Footer({ lang, onReplayIntro }: FooterProps) {
  const tNav = COPY[lang].nav;
  const tFooter = COPY[lang].footer;

  return (
    <footer className="bg-[#0D0F12] text-neutral-300 border-t border-white/10 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 font-display text-lg font-semibold text-white tracking-tight"
            >
              <BrandLogo size="md" ring="dark" />
              <span>{SHOWROOM_INFO.brandName}</span>
            </a>
            <p className="mt-3 text-sm text-neutral-400 max-w-sm leading-relaxed">
              {tFooter.tagline}
            </p>
            <p className="mt-4 text-sm text-neutral-300">{SHOWROOM_INFO.address[lang]}</p>
            <a
              href={`tel:${SHOWROOM_INFO.phoneRaw}`}
              className="mt-1.5 inline-block font-mono text-sm text-neutral-200 hover:text-white tabular-nums transition-colors"
            >
              {SHOWROOM_INFO.phoneDisplay}
            </a>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-neutral-400 tracking-wide mb-4">
              {lang === 'bn' ? 'দ্রুত লিংক' : 'Navigation'}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#inventory" className="hover:text-white transition-colors">
                  {tNav.inventory}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {tNav.services}
                </a>
              </li>
              <li>
                <a href="#financing" className="hover:text-white transition-colors">
                  {tNav.financing}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {tNav.about}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {tNav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-neutral-400 tracking-wide mb-4">
              {lang === 'bn' ? 'অফিশিয়াল চ্যানেল' : 'Official Channels'}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={SHOWROOM_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>Facebook Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SHOWROOM_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>WhatsApp Desk</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
            <p className="mt-5 text-xs text-neutral-400">{SHOWROOM_INFO.hours[lang]}</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {tFooter.rights}
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'bn' ? 'ব্র্যান্ড ইন্ট্রো আবার দেখুন' : 'Replay Intro'}</span>
            </button>
            <span aria-hidden="true" className="text-white/15">
              ·
            </span>
            <p className="font-mono">{SHOWROOM_INFO.facebookHandle}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

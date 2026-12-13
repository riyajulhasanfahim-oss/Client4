import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  CLIENT_STORIES,
  COPY,
  Language,
  SHOWROOM_INFO,
} from '../data/showroomData';
import { BrandLogo } from './BrandLogo';

export type InquiryMode = 'visit' | 'preorder' | 'tradein';

interface AboutAndContactProps {
  lang: Language;
  inquiryMode: InquiryMode;
  onInquiryModeChange: (mode: InquiryMode) => void;
  prefilledVehicle: string;
  prefilledNotes: string;
}

export function AboutAndContact({
  lang,
  inquiryMode,
  onInquiryModeChange,
  prefilledVehicle,
  prefilledNotes,
}: AboutAndContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const tAbout = COPY[lang].about;
  const tContact = COPY[lang].contact;

  useEffect(() => {
    if (prefilledVehicle) setVehicle(prefilledVehicle);
  }, [prefilledVehicle]);

  useEffect(() => {
    if (prefilledNotes) setNotes(prefilledNotes);
  }, [prefilledNotes]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SHOWROOM_INFO.address.en);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanedName = name.trim();
    const cleanedPhone = phone.replace(/[\s-]/g, '');

    if (cleanedName.length < 2) {
      setError(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।'
          : 'Please enter your full name.'
      );
      return;
    }

    if (!/^(\+?88)?01[3-9]\d{8}$/.test(cleanedPhone)) {
      setError(
        lang === 'bn'
          ? 'সঠিক বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01958-369636)।'
          : 'Please enter a valid Bangladesh mobile number (e.g. 01958-369636).'
      );
      return;
    }

    const refId = `CA-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setName('');
    setPhone('');
    setDate('');
    setNotes('');
    setError('');
  };

  const submitLabel =
    inquiryMode === 'visit'
      ? tContact.submitVisit
      : inquiryMode === 'preorder'
      ? tContact.submitPreorder
      : tContact.submitTradeIn;

  const whatsappDirectUrl = `https://wa.me/8801958369636?text=${encodeURIComponent(
    `Hello Classic Autos BD, I submitted inquiry ${submittedRef ?? ''} for ${
      vehicle || 'a showroom vehicle'
    }. Name: ${name || 'Customer'}`
  )}`;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Classic Autos BD 33 Jahurul Islam Avenue Aftabnagar Dhaka'
  )}`;

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 bg-[#F7F7F5] scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split: Showroom Details + Appointment / Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Verified Showroom Profile & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <BrandLogo size="md" ring="light" />
                <p className="text-xs sm:text-sm font-medium text-[#9E1B24]">{tAbout.kicker}</p>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111317] text-balance">
                {tAbout.title}
              </h2>
              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[#525866] leading-relaxed">
                {tAbout.subtitle}
              </p>

              {/* Verified Contact Specs */}
              <dl className="mt-7 sm:mt-8 space-y-5 border-t border-[#E4E4E0] pt-7 sm:pt-8">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#9E1B24] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold text-[#525866]">{tAbout.addressLabel}</dt>
                    <dd className="mt-1 text-base font-medium text-[#111317]">
                      {SHOWROOM_INFO.address[lang]}
                    </dd>
                    {/* Quick Mobile & Desktop Directions / Copy */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111317] bg-white border border-[#E4E4E0] hover:border-[#111317] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Navigation className="w-3.5 h-3.5 text-[#9E1B24]" />
                        <span>{lang === 'bn' ? 'ম্যাপে দেখুন' : 'Get Directions'}</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#111317] bg-white border border-[#E4E4E0] hover:border-[#111317] rounded-lg transition-colors whitespace-nowrap"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{lang === 'bn' ? 'কপি হয়েছে' : 'Copied'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#525866]" />
                            <span>{lang === 'bn' ? 'ঠিকানা কপি করুন' : 'Copy Address'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#9E1B24] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-[#525866]">{tAbout.hotlineLabel}</dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:${SHOWROOM_INFO.phoneRaw}`}
                        className="font-mono text-base font-semibold text-[#111317] hover:text-[#9E1B24] tabular-nums transition-colors"
                      >
                        {SHOWROOM_INFO.phoneDisplay}
                      </a>
                      <a
                        href={SHOWROOM_INFO.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E1B24] hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#9E1B24] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-semibold text-[#525866]">{tAbout.hoursLabel}</dt>
                    <dd className="mt-1 text-base text-[#111317]">{SHOWROOM_INFO.hours[lang]}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Official Facebook Page Callout */}
            <div className="mt-7 pt-6 border-t border-[#E4E4E0]">
              <p className="text-xs font-semibold text-[#525866]">{tAbout.socialLabel}</p>
              <a
                href={SHOWROOM_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#111317] hover:text-[#9E1B24] transition-colors"
              >
                <span>{tAbout.followFacebook}</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
              <p className="font-mono text-xs text-[#525866]">
                {SHOWROOM_INFO.facebookHandle}
              </p>
            </div>
          </div>

          {/* Right: Validated Interactive Inquiry Form */}
          <div
            id="contact"
            className="lg:col-span-7 bg-white border border-[#E4E4E0] rounded-2xl p-5 sm:p-8 scroll-mt-20 flex flex-col justify-between"
          >
            {submittedRef ? (
              <div className="my-auto py-8 text-center max-w-md mx-auto">
                <div className="relative inline-flex items-center justify-center">
                  <BrandLogo size="lg" ring="light" />
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 bg-white rounded-full absolute -bottom-1 -right-1" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#111317]">
                  {tContact.confirmedTitle}
                </h3>
                <p className="mt-2 font-mono text-sm font-medium text-[#9E1B24] tabular-nums">
                  Ref: {submittedRef}
                </p>
                <p className="mt-3 text-sm text-[#525866] leading-relaxed">
                  {tContact.confirmedDesc}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#111317] hover:bg-[#272B33] rounded-xl sm:rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Showroom</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 text-sm font-medium text-[#111317] bg-[#F7F7F5] hover:bg-[#ECECE8] border border-[#E4E4E0] rounded-xl sm:rounded-md transition-colors whitespace-nowrap"
                  >
                    {tContact.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111317] tracking-tight">
                  {tContact.title}
                </h3>
                <p className="mt-2 text-sm text-[#525866]">{tContact.subtitle}</p>

                {/* Intent Mode Segmented Tabs (44px touch targets) */}
                <div
                  role="tablist"
                  aria-label="Inquiry Type"
                  className="mt-6 grid grid-cols-3 gap-1 p-1 bg-[#ECECE8] rounded-xl"
                >
                  {(
                    [
                      { id: 'visit', label: tContact.tabVisit },
                      { id: 'preorder', label: tContact.tabPreorder },
                      { id: 'tradein', label: tContact.tabTradeIn },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={inquiryMode === tab.id}
                      onClick={() => onInquiryModeChange(tab.id)}
                      className={`min-h-[42px] py-2 px-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap truncate ${
                        inquiryMode === tab.id
                          ? 'bg-white text-[#111317] shadow-xs'
                          : 'text-[#525866] hover:text-[#111317]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Form Inputs use text-base on mobile (prevents iOS Safari zoom) and 48px touch heights */}
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#111317] mb-1.5"
                      >
                        {tContact.nameLabel}
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={tContact.namePlaceholder}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-xl sm:rounded-md text-[#111317] placeholder:text-[#787F8C] focus:bg-white focus:border-[#111317] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold text-[#111317] mb-1.5"
                      >
                        {tContact.phoneLabel}
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={tContact.phonePlaceholder}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-xl sm:rounded-md text-[#111317] font-mono placeholder:font-sans placeholder:text-[#787F8C] focus:bg-white focus:border-[#111317] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-vehicle"
                        className="block text-xs font-semibold text-[#111317] mb-1.5"
                      >
                        {tContact.vehicleLabel}
                      </label>
                      <input
                        id="inquiry-vehicle"
                        type="text"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder={tContact.vehiclePlaceholder}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-xl sm:rounded-md text-[#111317] placeholder:text-[#787F8C] focus:bg-white focus:border-[#111317] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-date"
                        className="block text-xs font-semibold text-[#111317] mb-1.5"
                      >
                        {tContact.dateLabel}
                      </label>
                      <input
                        id="inquiry-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full min-h-[48px] px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-xl sm:rounded-md text-[#111317] focus:bg-white focus:border-[#111317] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-semibold text-[#111317] mb-1.5"
                    >
                      {tContact.notesLabel}
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={tContact.notesPlaceholder}
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-xl sm:rounded-md text-[#111317] placeholder:text-[#787F8C] focus:bg-white focus:border-[#111317] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#9E1B24] bg-[#9E1B24]/8 border border-[#9E1B24]/25 rounded-lg px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:flex-1 min-h-[48px] py-3.5 px-6 text-sm font-semibold text-white bg-[#9E1B24] hover:bg-[#7F151C] active:scale-[0.98] rounded-xl sm:rounded-md transition-all whitespace-nowrap"
                    >
                      {submitLabel}
                    </button>

                    <a
                      href={`tel:${SHOWROOM_INFO.phoneRaw}`}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-medium text-[#111317] bg-[#F7F7F5] hover:bg-[#ECECE8] border border-[#E4E4E0] rounded-xl sm:rounded-md transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#9E1B24]" />
                      <span>{tContact.callDirectly}</span>
                    </a>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Client Delivery Stories — Horizontal Swipe Carousel on Mobile, 3-Column Grid on Desktop */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-[#E4E4E0]">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111317] tracking-tight">
            {tAbout.clientHeading}
          </h3>

          <div className="mt-6 sm:mt-8 flex md:grid md:grid-cols-3 gap-5 sm:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
            {CLIENT_STORIES.map((story) => (
              <figure
                key={story.id}
                className="min-w-[85vw] sm:min-w-[340px] md:min-w-0 snap-start flex flex-col justify-between bg-white border border-[#E4E4E0] rounded-2xl p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#9E1B24]">{story.vehicle}</p>
                  <blockquote className="mt-3 text-sm text-[#111317] leading-relaxed">
                    “{story.quote[lang]}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-[#ECECE8]">
                  <p className="text-sm font-semibold text-[#111317]">{story.name}</p>
                  <p className="mt-0.5 text-xs text-[#525866]">
                    {story.role} · {story.location}
                  </p>
                  <p className="mt-1 text-xs text-[#787F8C]">{story.deliveryDate}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

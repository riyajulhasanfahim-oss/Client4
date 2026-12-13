import { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COPY,
  Language,
  SERVICE_PILLARS,
  VEHICLES,
  Vehicle,
  formatBdt,
  formatBdtLakh,
} from '../data/showroomData';

interface ServicesAndFinancingProps {
  lang: Language;
  presetVehicle: Vehicle | null;
  onApplyFinancing: (summaryText: string, vehicleName: string) => void;
}

export function ServicesAndFinancing({
  lang,
  presetVehicle,
  onApplyFinancing,
}: ServicesAndFinancingProps) {
  const [selectedId, setSelectedId] = useState<string>(VEHICLES[0].id);
  const [priceBdt, setPriceBdt] = useState<number>(VEHICLES[0].priceBdt);
  const [downPercent, setDownPercent] = useState<number>(30);
  const [interestRate, setInterestRate] = useState<number>(12.5);
  const [tenureMonths, setTenureMonths] = useState<number>(60);

  const t = COPY[lang].services;

  useEffect(() => {
    if (presetVehicle) {
      setSelectedId(presetVehicle.id);
      setPriceBdt(presetVehicle.priceBdt);
    }
  }, [presetVehicle]);

  const handleVehicleSelect = (val: string) => {
    setSelectedId(val);
    if (val !== 'custom') {
      const found = VEHICLES.find((v) => v.id === val);
      if (found) setPriceBdt(found.priceBdt);
    }
  };

  const calculation = useMemo(() => {
    const downPayment = Math.round((priceBdt * downPercent) / 100);
    const loanPrincipal = Math.max(0, priceBdt - downPayment);
    const monthlyRate = interestRate / 12 / 100;

    let monthlyEmi = 0;
    if (loanPrincipal > 0) {
      if (monthlyRate === 0) {
        monthlyEmi = loanPrincipal / tenureMonths;
      } else {
        const factor = Math.pow(1 + monthlyRate, tenureMonths);
        monthlyEmi = (loanPrincipal * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalPayableLoan = monthlyEmi * tenureMonths;
    const totalInterest = Math.max(0, totalPayableLoan - loanPrincipal);
    const principalShare =
      totalPayableLoan > 0 ? Math.round((loanPrincipal / totalPayableLoan) * 100) : 100;

    return {
      downPayment,
      loanPrincipal,
      monthlyEmi,
      totalInterest,
      principalShare,
    };
  }, [priceBdt, downPercent, interestRate, tenureMonths]);

  const handleApply = () => {
    const vehicleObj = VEHICLES.find((v) => v.id === selectedId);
    const vehicleLabel = vehicleObj
      ? `${vehicleObj.year} ${vehicleObj.make} ${vehicleObj.model}`
      : `Custom Budget (${formatBdtLakh(priceBdt, lang)})`;

    const summary = `Auto loan request: Price ${formatBdt(priceBdt)}, ${downPercent}% down (${formatBdt(
      calculation.downPayment
    )}), ${tenureMonths} months @ ${interestRate}% APR — Est. EMI ${formatBdt(
      calculation.monthlyEmi
    )}/mo.`;

    onApplyFinancing(summary, vehicleLabel);
  };

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-28 bg-white border-y border-[#E4E4E0] scroll-mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Numbered Capabilities with Adjacent Proof */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-[#9E1B24] mb-2">{t.kicker}</p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111317] text-balance">
              {t.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">{t.subtitle}</p>

            <ol className="mt-8 sm:mt-10 divide-y divide-[#ECECE8] border-t border-[#ECECE8]">
              {SERVICE_PILLARS.map((pillar) => (
                <li key={pillar.number} className="py-5 sm:py-6 first:pt-5 sm:first:pt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-sm font-semibold text-[#9E1B24] tabular-nums shrink-0">
                      {pillar.number}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#111317]">
                      {pillar.title[lang]}
                    </h3>
                  </div>
                  <p className="mt-2 pl-9 text-sm text-[#525866] leading-relaxed">
                    {pillar.description[lang]}
                  </p>
                  <p className="mt-2.5 pl-9 text-xs font-medium text-[#111317]">
                    {pillar.proof[lang]}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Interactive Bangladesh Auto Loan / EMI Calculator */}
          <div
            id="financing"
            className="lg:col-span-6 bg-[#F7F7F5] border border-[#E4E4E0] rounded-2xl p-5 sm:p-8 scroll-mt-20"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111317] tracking-tight">
              {t.emiTitle}
            </h3>
            <p className="mt-2 text-sm text-[#525866] leading-relaxed">{t.emiSubtitle}</p>

            <div className="mt-6 sm:mt-7 space-y-6">
              {/* Vehicle Preset Selector (16px on mobile avoids iOS zoom) */}
              <div>
                <label
                  htmlFor="emi-vehicle-select"
                  className="block text-xs font-semibold text-[#111317] mb-2"
                >
                  {t.selectVehicle}
                </label>
                <select
                  id="emi-vehicle-select"
                  value={selectedId}
                  onChange={(e) => handleVehicleSelect(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm bg-white border border-[#E4E4E0] rounded-xl sm:rounded-md text-[#111317] focus:border-[#111317] focus:outline-none"
                >
                  {VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.year} {v.make} {v.model} ({formatBdtLakh(v.priceBdt, lang)})
                    </option>
                  ))}
                  <option value="custom">{t.customBudget}</option>
                </select>
              </div>

              {/* Price Slider */}
              <div>
                <div className="flex items-center justify-between gap-4 text-sm mb-3">
                  <label htmlFor="emi-price" className="font-medium text-[#111317]">
                    {t.vehiclePriceLabel}
                  </label>
                  <span className="font-mono font-semibold text-[#111317] tabular-nums">
                    {formatBdt(priceBdt)}
                  </span>
                </div>
                <input
                  id="emi-price"
                  type="range"
                  min={2000000}
                  max={20000000}
                  step={50000}
                  value={priceBdt}
                  onChange={(e) => {
                    setSelectedId('custom');
                    setPriceBdt(Number(e.target.value));
                  }}
                  className="showroom-slider w-full"
                />
                <div className="mt-2 flex justify-between text-xs text-[#525866] font-mono tabular-nums">
                  <span>৳ 20 Lakh</span>
                  <span>৳ 2.00 Cr</span>
                </div>
              </div>

              {/* Down Payment & Interest Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-5">
                <div>
                  <div className="flex items-center justify-between text-sm mb-3">
                    <label htmlFor="emi-down" className="font-medium text-[#111317]">
                      {t.downPaymentLabel}
                    </label>
                    <span className="font-mono font-semibold text-[#111317] tabular-nums">
                      {downPercent}%
                    </span>
                  </div>
                  <input
                    id="emi-down"
                    type="range"
                    min={20}
                    max={70}
                    step={5}
                    value={downPercent}
                    onChange={(e) => setDownPercent(Number(e.target.value))}
                    className="showroom-slider w-full"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-3">
                    <label htmlFor="emi-rate" className="font-medium text-[#111317]">
                      {t.interestLabel}
                    </label>
                    <span className="font-mono font-semibold text-[#111317] tabular-nums">
                      {interestRate.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="emi-rate"
                    type="range"
                    min={9}
                    max={16}
                    step={0.5}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="showroom-slider w-full"
                  />
                </div>
              </div>

              {/* Tenure Segmented Control (44px touch targets) */}
              <div>
                <span className="block text-sm font-medium text-[#111317] mb-2">
                  {t.tenureLabel}
                </span>
                <div className="grid grid-cols-5 gap-1.5 p-1 bg-[#ECECE8] rounded-xl">
                  {[12, 24, 36, 48, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setTenureMonths(m)}
                      className={`min-h-[42px] py-2 text-xs sm:text-sm font-mono font-medium rounded-lg transition-colors tabular-nums whitespace-nowrap ${
                        tenureMonths === m
                          ? 'bg-white text-[#111317] shadow-xs'
                          : 'text-[#525866] hover:text-[#111317]'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Calculation Output */}
              <div className="bg-white border border-[#E4E4E0] rounded-xl p-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 pb-4 border-b border-[#ECECE8]">
                  <span className="text-xs font-medium text-[#525866]">{t.monthlyEmi}</span>
                  <span className="font-mono text-2xl sm:text-3xl font-semibold text-[#9E1B24] tabular-nums">
                    {formatBdt(calculation.monthlyEmi)}
                    <span className="text-xs font-normal text-[#525866]"> / mo</span>
                  </span>
                </div>

                {/* Principal vs Interest Ratio Bar */}
                <div className="mt-4">
                  <div className="h-2 w-full rounded-full bg-[#ECECE8] overflow-hidden flex">
                    <div
                      className="h-full bg-[#111317] transition-all duration-200"
                      style={{ width: `${calculation.principalShare}%` }}
                    />
                    <div
                      className="h-full bg-[#9E1B24] transition-all duration-200"
                      style={{ width: `${100 - calculation.principalShare}%` }}
                    />
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3 text-xs">
                  <div>
                    <dt className="text-[#525866]">{t.downPaymentAmount}</dt>
                    <dd className="mt-1 font-mono font-semibold text-[#111317] tabular-nums">
                      {formatBdtLakh(calculation.downPayment, lang)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#525866]">{t.loanAmount}</dt>
                    <dd className="mt-1 font-mono font-semibold text-[#111317] tabular-nums">
                      {formatBdtLakh(calculation.loanPrincipal, lang)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#525866]">{t.totalInterest}</dt>
                    <dd className="mt-1 font-mono font-semibold text-[#111317] tabular-nums">
                      {formatBdtLakh(calculation.totalInterest, lang)}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={handleApply}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#111317] hover:bg-[#272B33] active:scale-[0.98] rounded-xl sm:rounded-md transition-all whitespace-nowrap"
              >
                <span>{t.applyFinancing}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

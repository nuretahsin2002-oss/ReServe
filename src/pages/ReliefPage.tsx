import React, { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  Droplets,
  FileText,
  Flame,
  Printer,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  ASSETS,
  getReliefUnitPrice,
  RELIEF_HUBS,
  RELIEF_TIERS,
} from '../data/catalog';
import { ReliefQuoteRecord, useStore } from '../context/StoreContext';
import { ProductImage } from '../components/ProductImage';

const ORG_TYPES = [
  'Scheduled Bank CSR Team',
  'Registered Disaster NGO (NGOAB)',
  'International NGO / UN Agency',
  'Corporate Foundation / Relief Trust',
] as const;

const SACK_PRESETS = [50, 200, 500, 1000] as const;

export const ReliefPage: React.FC = () => {
  const { reliefQuotes, submitReliefQuote } = useStore();

  const [organizationName, setOrganizationName] = useState('');
  const [organizationType, setOrganizationType] = useState<string>(ORG_TYPES[0]);
  const [registrationId, setRegistrationId] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [sacksCount, setSacksCount] = useState<number>(200);
  const [prepositionHub, setPrepositionHub] = useState<string>(RELIEF_HUBS[0]);
  const [targetSchedule, setTargetSchedule] = useState('Pre-Monsoon Buffer (May 2027)');
  const [sfdComplianceRequested, setSfdComplianceRequested] = useState(true);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<ReliefQuoteRecord | null>(null);

  const tier = useMemo(() => getReliefUnitPrice(sacksCount), [sacksCount]);
  const totalMealsMin = sacksCount * 50;
  const totalMealsMax = sacksCount * 55;
  const totalWeightKg = sacksCount * 5;
  const exVatTotal = sacksCount * tier.exVatPricePerSackBdt;
  const costPerHotMeal = (tier.exVatPricePerSackBdt / 52.5).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!organizationName.trim() || !contactName.trim() || !contactEmail.trim()) {
      setError('Please complete Organization Name, Contact Person, and Official Email.');
      return;
    }
    if (sacksCount < 20) {
      setError('Minimum institutional EX-VAT batch is 20 sacks (100 kg / ~1,050 hot meals).');
      return;
    }

    const record = submitReliefQuote({
      organizationName: organizationName.trim(),
      organizationType,
      registrationId: registrationId.trim() || 'Pending verification',
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      contactPhone: contactPhone.trim() || 'Not provided',
      sacksCount,
      totalMeals: Math.round(sacksCount * 52.5),
      exVatUnitPriceBdt: tier.exVatPricePerSackBdt,
      exVatTotalBdt: exVatTotal,
      prepositionHub,
      targetSchedule: targetSchedule.trim(),
      sfdComplianceRequested,
      notes: notes.trim(),
    });

    setSubmittedQuote(record);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 space-y-14">
      {/* Hero Split: Institutional Relief Specs + Uploaded 5 kg Shelter Pack PNG */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-b border-[#E4E0D6] pb-12">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#B57D14]">
              Institutional B2B &amp; Disaster Response Procurement
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#171A17] leading-[1.1]">
              5 kg One-Chula Shelter Packs for Day 3+ communal relief.
            </h1>
          </div>

          <p className="text-base text-[#5C615B] leading-relaxed">
            Engineered for flood shelters and cyclone embankments where cooking fuel and dry space are scarce. Each moisture-barrier burlap sack cooks 50–55 hot, nutrient-dense rescued-vegetable khichuri meals in 10–12 minutes on a single communal stove, with Halotab water purification tablets sealed inside.
          </p>

          {/* Operational Spec Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-white border border-[#E4E0D6] rounded-lg p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#5C615B]">
                <Flame className="w-3.5 h-3.5 text-[#1B4327]" /> Single-Stove Yield
              </div>
              <p className="font-mono text-lg font-semibold tabular-nums text-[#171A17]">
                50–55 meals
              </p>
              <p className="text-xs text-[#5C615B]">10–12 min on 1 chula</p>
            </div>

            <div className="bg-white border border-[#E4E0D6] rounded-lg p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#5C615B]">
                <Droplets className="w-3.5 h-3.5 text-[#1B4327]" /> Safe Water Built-In
              </div>
              <p className="font-mono text-lg font-semibold tabular-nums text-[#171A17]">
                Halotab Kit
              </p>
              <p className="text-xs text-[#5C615B]">Purifies floodwater per pot</p>
            </div>

            <div className="bg-white border border-[#E4E0D6] rounded-lg p-4 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#5C615B]">
                <Truck className="w-3.5 h-3.5 text-[#1B4327]" /> Ambient Reserve
              </div>
              <p className="font-mono text-lg font-semibold tabular-nums text-[#171A17]">
                12 Months
              </p>
              <p className="text-xs text-[#5C615B]">Stackable 5 kg sacks</p>
            </div>
          </div>

          {/* Bangladesh Bank SFD Circular 01 Compliance Box (No border-l-4 cliché) */}
          <div className="bg-[#F4F1EA] border border-[#DFD7C5] rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1B4327]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Bangladesh Bank SFD Circular 01 · Section 6.5.1 CSR Alignment</span>
            </div>
            <p className="text-xs sm:text-sm text-[#5C615B] leading-relaxed">
              Procurement documentation is structured for scheduled bank CSR committees and NGOAB-registered disaster organizations under <strong className="text-[#171A17] font-semibold">Bangladesh Bank Sustainable Finance Department (SFD) Circular 01, Section 6.5.1</strong> (Disaster Management &amp; Emergency Relief). EX-VAT Mushak-compliant invoicing, batch lab certificates, and regional pre-positioning challans are issued with every confirmed order.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[380px] bg-[#F4F1EA] border border-[#E4E0D6] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#5C615B]">
              <span>One-Chula Shelter Pack · 5 kg</span>
              <span className="font-mono tabular-nums text-[#171A17] font-medium">
                From Tk 1,650 EX-VAT
              </span>
            </div>

            <div className="my-auto py-4 flex items-center justify-center">
              <ProductImage
                src={ASSETS.shelterPack}
                alt="ReServe 5 kg One-Chula Shelter Pack burlap sack with Halotab water tablets"
                fallbackTitle="5 kg One-Chula Shelter Pack"
                className="w-full max-w-xs max-h-[360px] object-contain"
              />
            </div>

            <div className="pt-4 border-t border-[#DFD7C5] flex items-center justify-between text-xs text-[#5C615B]">
              <span>Rescued winter vegetables</span>
              <span>EX-VAT institutional pricing</span>
            </div>
          </div>
        </div>
      </section>

      {/* EX-VAT Tiered Rate Table */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="text-2xl font-semibold text-[#171A17]">
            EX-VAT Institutional Pricing Tiers
          </h2>
          <p className="text-xs text-[#5C615B]">
            VAT exemption / Mushak 6.3 institutional relief documentation supported
          </p>
        </div>

        <div className="bg-white border border-[#E4E0D6] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E0D6] bg-[#FAFAF7] text-xs font-medium text-[#5C615B]">
                  <th className="py-3.5 px-5">Procurement Tier</th>
                  <th className="py-3.5 px-5">Volume (5 kg Sacks)</th>
                  <th className="py-3.5 px-5 text-right">EX-VAT / Sack</th>
                  <th className="py-3.5 px-5 text-right">Est. Cost / Hot Meal</th>
                  <th className="py-3.5 px-5 text-right">Dispatch Lead Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E0D6] text-sm">
                {RELIEF_TIERS.map((t) => {
                  const isCurrent = t.label === tier.label;
                  return (
                    <tr
                      key={t.label}
                      className={isCurrent ? 'bg-[#F4F1EA]/70 font-medium' : 'hover:bg-[#FAFAF7]'}
                    >
                      <td className="py-3.5 px-5 text-[#171A17]">{t.label}</td>
                      <td className="py-3.5 px-5 font-mono text-xs tabular-nums text-[#5C615B]">
                        {t.maxSacks ? `${t.minSacks} – ${t.maxSacks}` : `${t.minSacks}+`}
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono font-semibold tabular-nums text-[#171A17]">
                        Tk {t.exVatPricePerSackBdt.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono text-xs tabular-nums text-[#1B4327]">
                        ~Tk {(t.exVatPricePerSackBdt / 52.5).toFixed(1)}
                      </td>
                      <td className="py-3.5 px-5 text-right text-xs text-[#5C615B]">
                        {t.leadTime}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Main Quote Request Form + Live EX-VAT Estimator */}
      {submittedQuote ? (
        <section className="max-w-3xl mx-auto bg-white border border-[#E4E0D6] rounded-xl p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E4E0D6] pb-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#1B4327]">
                Pro-Forma EX-VAT Quote Issued · {submittedQuote.id}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#171A17]">
                {submittedQuote.organizationName}
              </h2>
              <p className="text-sm text-[#5C615B]">
                {submittedQuote.organizationType} · Reg/Code: {submittedQuote.registrationId}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#171A17] bg-[#F4F1EA] hover:bg-[#E8DEC8] rounded-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Pro-Forma
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">Procurement Quantity</p>
              <p className="font-mono font-semibold tabular-nums text-[#171A17]">
                {submittedQuote.sacksCount.toLocaleString()} sacks (
                {((submittedQuote.sacksCount * 5) / 1000).toFixed(2)} MT)
              </p>
              <p className="text-xs text-[#5C615B] font-mono tabular-nums">
                Est. {submittedQuote.totalMeals.toLocaleString()} hot meals + Halotab kits
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">EX-VAT Total Estimate</p>
              <p className="font-mono text-2xl font-semibold tabular-nums text-[#1B4327]">
                Tk {submittedQuote.exVatTotalBdt.toLocaleString()}
              </p>
              <p className="text-xs text-[#5C615B] font-mono tabular-nums">
                Tk {submittedQuote.exVatUnitPriceBdt.toLocaleString()} / 5 kg sack (EX-VAT)
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">Pre-Positioning Hub &amp; Schedule</p>
              <p className="font-medium text-[#171A17]">{submittedQuote.prepositionHub}</p>
              <p className="text-xs text-[#5C615B]">{submittedQuote.targetSchedule}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">Primary Contact</p>
              <p className="font-medium text-[#171A17]">{submittedQuote.contactName}</p>
              <p className="text-xs text-[#5C615B]">
                {submittedQuote.contactEmail} · {submittedQuote.contactPhone}
              </p>
            </div>
          </div>

          {submittedQuote.sfdComplianceRequested && (
            <div className="bg-[#F4F1EA] border border-[#DFD7C5] rounded-lg p-4 text-xs text-[#171A17] flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#1B4327] shrink-0 mt-0.5" />
              <span>
                Bangladesh Bank SFD Circular 01 (Section 6.5.1) CSR Compliance Dossier &amp; EX-VAT Mushak template included in this quote package.
              </span>
            </div>
          )}

          <div className="pt-4 border-t border-[#E4E0D6] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSubmittedQuote(null)}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md cursor-pointer"
            >
              Submit Another Institutional Quote
            </button>
          </div>
        </section>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: B2B Quote Form */}
          <div className="lg:col-span-8 bg-white border border-[#E4E0D6] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-[#E4E0D6] pb-5">
              <p className="text-xs font-medium text-[#1B4327] inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4" /> Dedicated B2B Quote Request
              </p>
              <h2 className="text-2xl font-semibold text-[#171A17]">
                Request EX-VAT Pricing &amp; Pre-Positioning Schedule
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">
                  Bank / NGO / Organization Name
                </span>
                <input
                  type="text"
                  required
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="e.g. BRAC Disaster Management / City Bank CSR"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">Organization Category</span>
                <select
                  value={organizationType}
                  onChange={(e) => setOrganizationType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                >
                  {ORG_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">
                  NGOAB Reg. / Bank BIN
                </span>
                <input
                  type="text"
                  value={registrationId}
                  onChange={(e) => setRegistrationId(e.target.value)}
                  placeholder="e.g. NGOAB-2841 or BIN"
                  className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">Procurement Officer</span>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Full name & title"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">Direct Phone</span>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+880 1XXX-XXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#171A17]">Official Work Email</span>
              <input
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="csr@bankname.com.bd or procurement@ngo.org"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
              />
            </label>

            {/* Volume Selector */}
            <div className="pt-2 border-t border-[#E4E0D6] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#171A17]">
                  Order Quantity (5 kg One-Chula Shelter Packs)
                </span>
                <div className="flex items-center gap-1.5">
                  {SACK_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setSacksCount(preset)}
                      className={`px-2.5 py-1 text-xs font-mono rounded border transition-colors cursor-pointer ${
                        sacksCount === preset
                          ? 'bg-[#1B4327] border-[#1B4327] text-white'
                          : 'bg-[#FAFAF7] border-[#E4E0D6] text-[#5C615B] hover:text-[#171A17]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min={20}
                  max={2000}
                  step={10}
                  value={Math.min(2000, sacksCount)}
                  onChange={(e) => setSacksCount(Number(e.target.value))}
                  aria-label="Number of 5 kg shelter packs"
                  className="flex-1 accent-[#1B4327]"
                />
                <input
                  type="number"
                  min={20}
                  max={20000}
                  value={sacksCount}
                  onChange={(e) => setSacksCount(Math.max(20, Number(e.target.value) || 20))}
                  className="w-28 px-3 py-2 text-sm font-mono font-semibold text-right bg-white border border-[#E4E0D6] rounded-md text-[#171A17]"
                />
              </div>
            </div>

            {/* Pre-Positioning Hub & Schedule */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">
                  Target Pre-Positioning Hub
                </span>
                <select
                  value={prepositionHub}
                  onChange={(e) => setPrepositionHub(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                >
                  {RELIEF_HUBS.map((hub) => (
                    <option key={hub} value={hub}>
                      {hub}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#171A17]">
                  Pre-Positioning / Dispatch Window
                </span>
                <input
                  type="text"
                  value={targetSchedule}
                  onChange={(e) => setTargetSchedule(e.target.value)}
                  placeholder="e.g. Pre-Monsoon May 2027 / Immediate 48h"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                />
              </label>
            </div>

            <label className="flex items-start gap-3 p-4 bg-[#FAFAF7] border border-[#E4E0D6] rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={sfdComplianceRequested}
                onChange={(e) => setSfdComplianceRequested(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#1B4327]"
              />
              <span className="text-xs leading-relaxed text-[#171A17]">
                <span className="font-semibold">
                  Include Bangladesh Bank SFD Circular 01 (Section 6.5.1) CSR Compliance &amp; EX-VAT Pack
                </span>
                <span className="block text-[#5C615B]">
                  Attaches CSR eligibility attestation, nutritional lab report, Halotab batch certs, and EX-VAT pro-forma invoice.
                </span>
              </span>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#171A17]">
                Warehouse Access or Split-Dispatch Notes (optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Specify palletization requirements, co-branding stencils for Bank CSR visibility, or multi-district split drop dates."
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
              />
            </label>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#9E2A2B] bg-[#FDF2F2] border border-[#F2C6C6] rounded-md p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors cursor-pointer"
            >
              Generate EX-VAT Pro-Forma Quote
            </button>
          </div>

          {/* Right 4 Columns: Live EX-VAT Impact & Cost Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#F4F1EA] border border-[#DFD7C5] rounded-2xl p-6 space-y-5">
            <div className="space-y-1 border-b border-[#DFD7C5] pb-4">
              <p className="text-xs font-medium text-[#1B4327] inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Live EX-VAT Estimate
              </p>
              <h3 className="font-sans text-lg font-semibold text-[#171A17]">
                {tier.label}
              </h3>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-[#5C615B]">5 kg Shelter Packs</span>
                <span className="font-mono font-semibold tabular-nums text-[#171A17]">
                  {sacksCount.toLocaleString()} sacks
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5C615B]">Total Dry Weight</span>
                <span className="font-mono tabular-nums text-[#171A17]">
                  {totalWeightKg.toLocaleString()} kg ({(totalWeightKg / 1000).toFixed(2)} MT)
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5C615B]">Hot Meals Yielded</span>
                <span className="font-mono font-semibold tabular-nums text-[#1B4327]">
                  {totalMealsMin.toLocaleString()} – {totalMealsMax.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5C615B]">EX-VAT Rate / Sack</span>
                <span className="font-mono tabular-nums text-[#171A17]">
                  Tk {tier.exVatPricePerSackBdt.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5C615B]">Cost / Hot Meal</span>
                <span className="font-mono tabular-nums text-[#171A17]">
                  ~Tk {costPerHotMeal}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5C615B]">Lead Time</span>
                <span className="text-xs font-medium text-[#171A17] text-right">
                  {tier.leadTime}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DFD7C5] space-y-1">
              <p className="text-xs text-[#5C615B]">Estimated EX-VAT Total</p>
              <p className="font-mono text-3xl font-semibold tabular-nums text-[#171A17]">
                Tk {exVatTotal.toLocaleString()}
              </p>
              <p className="text-xs text-[#5C615B]">
                Includes Halotab water purification strips inside every 5 kg sack.
              </p>
            </div>
          </aside>
        </form>
      )}

      {/* Saved B2B Quotes Log */}
      {reliefQuotes.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-[#E4E0D6]">
          <h2 className="text-2xl font-semibold text-[#171A17]">
            Recent Institutional Quote Requests
          </h2>
          <div className="bg-white border border-[#E4E0D6] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E4E0D6] bg-[#FAFAF7] text-xs font-medium text-[#5C615B]">
                    <th className="py-3.5 px-5">Ref ID</th>
                    <th className="py-3.5 px-5">Organization</th>
                    <th className="py-3.5 px-5">Pre-Positioning Hub</th>
                    <th className="py-3.5 px-5 text-right">Sacks</th>
                    <th className="py-3.5 px-5 text-right">EX-VAT Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E0D6] text-sm">
                  {reliefQuotes.map((q) => (
                    <tr key={q.id} className="hover:bg-[#FAFAF7]">
                      <td className="py-3.5 px-5 font-mono text-xs text-[#171A17]">{q.id}</td>
                      <td className="py-3.5 px-5">
                        <p className="font-semibold text-[#171A17]">{q.organizationName}</p>
                        <p className="text-xs text-[#5C615B]">{q.organizationType}</p>
                      </td>
                      <td className="py-3.5 px-5 text-xs text-[#5C615B]">
                        {q.prepositionHub} · {q.targetSchedule}
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono tabular-nums text-[#171A17]">
                        {q.sacksCount.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono font-semibold tabular-nums text-[#1B4327]">
                        Tk {q.exVatTotalBdt.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

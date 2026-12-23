import React, { useState } from 'react';
import { ArrowRight, Check, RotateCcw, ShieldCheck, Timer } from 'lucide-react';
import { ASSETS, FLAVORS, FlavorId, PlanId, PLANS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { AppRoute } from '../lib/router';
import { ProductImage } from '../components/ProductImage';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onSelectPlanAndGo: (planId: PlanId, focusFlavor?: FlavorId) => void;
}

const PREP_STEPS = [
  {
    index: '01',
    title: 'Tear & pour into a mug or bowl',
    timeRange: '0:00 – 0:30',
    waterMl: '110g dry mix',
    detail:
      'Empty one kraft pouch of pre-roasted kalijeera rice, moong dal, rescued dehydrated winter vegetables, and whole-spice tadka directly into any hostel bowl or insulated tumbler.',
  },
  {
    index: '02',
    title: 'Add 280 ml boiling kettle water',
    timeRange: '0:30 – 1:00',
    waterMl: '280 ml at 95–100°C',
    detail:
      'Pour straight from your electric kettle until water sits half an inch above the grains. Stir once to release the mustard oil, ghee-jeera, or Old Dhaka spice blend.',
  },
  {
    index: '03',
    title: 'Cover for 5 minutes, stir & eat hot',
    timeRange: '1:00 – 5:00',
    waterMl: 'Ready · 410–465 kcal',
    detail:
      'Place a plate or lid on top and let steam rehydrate the grains and vegetables completely. Fluff with a spoon for thick, homestyle bhuna khichuri—no stove, no oil splatter, no pan to scrub.',
  },
] as const;

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectPlanAndGo }) => {
  const { impact, freeVegCredits } = useStore();
  const [activePrepStep, setActivePrepStep] = useState<number>(0);

  const currentStep = PREP_STEPS[activePrepStep];

  return (
    <div className="space-y-24 pb-8">
      {/* 1. Hero Section + Full-Width Live Impact Strip */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-[#5C615B]">
              Bashundhara R/A · IUB &amp; NSU Student Subscriptions
            </p>

            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] tracking-tight font-semibold text-[#171A17]">
              Hot bhuna khichuri in five minutes from an electric kettle.
            </h1>

            <p className="text-base sm:text-lg text-[#5C615B] leading-relaxed max-w-xl">
              Crafted from rescued winter vegetables and regional Bangladeshi spices in returnable kraft pouches. Built for late-night campus deadlines—and scaled into 5 kg communal relief packs for disaster response.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('/subscribe')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4327]"
              >
                Build Your Box
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/relief')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171A17] hover:text-[#1B4327] border-b border-[#171A17]/30 hover:border-[#1B4327] pb-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                NGO &amp; Bank CSR Relief Packs
              </button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C615B]">
              <span>From Tk 61.90 / meal</span>
              <span aria-hidden="true">·</span>
              <span>bKash / Nagad / Campus COD</span>
              <span aria-hidden="true">·</span>
              <span>Return 10 pouches = 1 free Veg pack</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] lg:min-h-[440px] bg-[#F4F1EA] border border-[#E4E0D6] rounded-xl p-6 sm:p-10 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-[#5C615B]">
                <span>Campus 4-Pack Subscription Box</span>
                <span className="font-mono tabular-nums text-[#171A17]">From Tk 260 / week</span>
              </div>

              <div className="my-auto py-4 flex items-center justify-center">
                <ProductImage
                  src={ASSETS.campusBox}
                  alt="ReServe Campus 4-Pack Box for weekly and monthly student subscriptions"
                  fallbackTitle="Campus 4-Pack Box"
                  className="w-full max-w-md max-h-[300px] object-contain transition-transform duration-300 hover:-translate-y-1"
                />
              </div>

              <div className="pt-4 border-t border-[#E4E0D6] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C615B]">
                <span>Batched Sun &amp; Wed evening drops</span>
                <span>Zero delivery burn · Pause any break</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Live Impact Counter Strip */}
        <div className="mt-10 bg-white border border-[#E4E0D6] rounded-xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E0D6]">
          <div className="p-6 sm:p-7 space-y-1">
            <p className="text-xs font-medium text-[#5C615B]">Meals Delivered</p>
            <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-[#171A17]">
              {impact.mealsDelivered.toLocaleString()}
            </p>
            <p className="text-xs text-[#5C615B]">
              Student boxes across IUB, NSU &amp; Bashundhara R/A
            </p>
          </div>

          <div className="p-6 sm:p-7 space-y-1">
            <p className="text-xs font-medium text-[#5C615B]">Winter Vegetables Rescued</p>
            <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-[#1B4327]">
              {impact.winterVegRescuedKg.toLocaleString()} <span className="text-lg font-normal text-[#5C615B]">kg</span>
            </p>
            <p className="text-xs text-[#5C615B]">
              Grade-B surplus dehydrated from Bogura &amp; Rangpur farms
            </p>
          </div>

          <div className="p-6 sm:p-7 space-y-1">
            <p className="text-xs font-medium text-[#5C615B]">Kraft Pouches Recycled</p>
            <p className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-[#B57D14]">
              {impact.pouchesRecycled.toLocaleString()}
            </p>
            <p className="text-xs text-[#5C615B]">
              Collected at campus Return-10 drop bins
            </p>
          </div>
        </div>
      </section>

      {/* 2. The Four Student Flavors */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4E0D6] pb-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#1B4327]">The Student Pantry</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171A17]">
              Four regional flavors, zero preservatives.
            </h2>
          </div>
          <p className="text-sm text-[#5C615B] max-w-md">
            Mix and match any combination in your weekly or monthly flat-pack box. Every pouch prints its Return-10 credit on the lower seam.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FLAVORS.map((flavor) => (
            <article
              key={flavor.id}
              className="group bg-white border border-[#E4E0D6] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/5] bg-[#F4F1EA] p-5 flex items-center justify-center overflow-hidden">
                <ProductImage
                  src={flavor.image}
                  alt={flavor.name}
                  fallbackTitle={flavor.name}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#5C615B]">
                    <span>{flavor.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{flavor.spiceLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{flavor.netWeight}</span>
                  </div>

                  <h3 className="font-sans text-base font-semibold text-[#171A17] leading-snug">
                    {flavor.name}
                  </h3>

                  <p className="text-sm text-[#5C615B] leading-relaxed">
                    {flavor.tagline}
                  </p>

                  <p className="text-xs text-[#5C615B] pt-1">
                    Rescued veg: {flavor.rescuedVeg}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E4E0D6] flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-base font-semibold tabular-nums text-[#171A17]">
                      Tk {flavor.unitPriceBdt}
                    </p>
                    <p className="text-xs text-[#5C615B] font-mono tabular-nums">
                      {flavor.proteinGrams}g protein · {flavor.calories} kcal
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlanAndGo(
                        flavor.category === 'chicken' ? 'weekly-flex' : 'weekly-veg',
                        flavor.id
                      )
                    }
                    className="px-3.5 py-2 text-xs font-semibold text-[#1B4327] bg-[#F4F1EA] hover:bg-[#1B4327] hover:text-white rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add to Box
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. 5-Minute Kettle Prep Visual */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="bg-[#F4F1EA] border border-[#E4E0D6] rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#1B4327]">5-Minute Kettle Prep</p>
                <h2 className="text-3xl font-semibold tracking-tight text-[#171A17]">
                  Designed for dorm desks, not full kitchens.
                </h2>
                <p className="text-sm text-[#5C615B] leading-relaxed">
                  Our instantized kalijeera rice and low-temp dehydrated winter vegetables rehydrate evenly using only boiling kettle water.
                </p>
              </div>

              <div className="space-y-2" role="tablist" aria-label="Kettle preparation steps">
                {PREP_STEPS.map((step, idx) => {
                  const selected = idx === activePrepStep;
                  return (
                    <button
                      key={step.index}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePrepStep(idx)}
                      className={`w-full text-left p-4 rounded-lg border transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-white border-[#1B4327] text-[#171A17]'
                          : 'bg-transparent border-transparent hover:bg-white/60 text-[#5C615B]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-sans text-sm font-semibold text-[#171A17]">
                          {step.index}. {step.title}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#5C615B] whitespace-nowrap shrink-0">
                          {step.timeRange}
                        </span>
                      </div>
                      {selected && (
                        <p className="mt-2 text-sm text-[#5C615B] leading-relaxed">
                          {step.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Kettle Prep Diagram */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E4E0D6] rounded-xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between text-xs text-[#5C615B] border-b border-[#E4E0D6] pb-4">
                  <span className="font-medium text-[#171A17]">
                    Step {currentStep.index} of 03 · {currentStep.title}
                  </span>
                  <span className="font-mono tabular-nums text-[#1B4327] font-semibold">
                    {currentStep.waterMl}
                  </span>
                </div>

                {/* Custom Editorial Kettle & Bowl Visual */}
                <div className="relative bg-[#FAFAF7] border border-[#E4E0D6] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center min-h-[250px]">
                  <svg
                    viewBox="0 0 420 200"
                    className="w-full max-w-md h-auto"
                    aria-hidden="true"
                  >
                    {/* Table baseline */}
                    <line x1="24" y1="176" x2="396" y2="176" stroke="#D8D2C5" strokeWidth="1.5" />

                    {/* Electric Kettle (left) */}
                    <g
                      style={{
                        transform: activePrepStep === 1 ? 'translate(34px, -18px) rotate(24deg)' : 'translate(0px, 0px)',
                        transformOrigin: '105px 120px',
                        transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <rect x="64" y="80" width="66" height="86" rx="10" fill="#F4F1EA" stroke="#171A17" strokeWidth="2" />
                      <path d="M130 92 L148 84 L130 106 Z" fill="#F4F1EA" stroke="#171A17" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M64 94 C44 94 44 146 64 146" fill="none" stroke="#171A17" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="72" y1="80" x2="122" y2="80" stroke="#1B4327" strokeWidth="4" strokeLinecap="round" />
                      <rect x="78" y="102" width="10" height="44" rx="5" fill="#E4E0D6" />
                      <rect x="80" y={activePrepStep >= 1 ? 124 : 108} width="6" height={activePrepStep >= 1 ? 20 : 36} rx="3" fill="#B57D14" />
                      <rect x="58" y="166" width="78" height="10" rx="3" fill="#171A17" />
                    </g>

                    {/* Pour stream (Step 2) */}
                    {activePrepStep === 1 && (
                      <path
                        d="M174 102 Q212 106 232 132"
                        fill="none"
                        stroke="#B57D14"
                        strokeWidth="3.5"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                      />
                    )}

                    {/* Kraft pouch pouring dry grains (Step 1) */}
                    {activePrepStep === 0 && (
                      <g>
                        <rect
                          x="248"
                          y="34"
                          width="54"
                          height="72"
                          rx="5"
                          transform="rotate(-24 275 70)"
                          fill="#E8DEC8"
                          stroke="#1B4327"
                          strokeWidth="2"
                        />
                        <circle cx="240" cy="112" r="2.5" fill="#B57D14" />
                        <circle cx="250" cy="122" r="2.5" fill="#1B4327" />
                        <circle cx="236" cy="126" r="2" fill="#B57D14" />
                        <circle cx="246" cy="104" r="2" fill="#5C615B" />
                      </g>
                    )}

                    {/* Steam ribbons (Step 3) */}
                    {activePrepStep === 2 && (
                      <g stroke="#1B4327" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7">
                        <path d="M242 98 C236 84 248 74 242 60" />
                        <path d="M266 92 C260 76 272 66 266 50" />
                        <path d="M290 98 C284 84 296 74 290 60" />
                      </g>
                    )}

                    {/* Student Ceramic Bowl (right) */}
                    <g>
                      {/* Lid resting on bowl during Step 3 */}
                      {activePrepStep === 2 && (
                        <g>
                          <path d="M206 116 L326 116" stroke="#1B4327" strokeWidth="3.5" strokeLinecap="round" />
                          <path d="M254 116 C254 108 278 108 278 116" fill="none" stroke="#1B4327" strokeWidth="2.5" />
                        </g>
                      )}
                      <path
                        d="M210 124 L322 124 C320 156 298 174 266 174 C234 174 212 156 210 124 Z"
                        fill="#FFFFFF"
                        stroke="#171A17"
                        strokeWidth="2"
                      />
                      {/* Khichuri fill level */}
                      <path
                        d={
                          activePrepStep === 0
                            ? 'M222 146 Q266 138 310 146 C305 162 288 170 266 170 C244 170 227 162 222 146 Z'
                            : 'M216 134 Q266 128 316 134 C312 158 292 170 266 170 C240 170 220 158 216 134 Z'
                        }
                        fill={activePrepStep === 2 ? '#C98F1E' : '#DFC280'}
                        opacity="0.85"
                      />
                      {/* Veg flecks */}
                      <circle cx="248" cy="148" r="3" fill="#1B4327" />
                      <circle cx="282" cy="152" r="3" fill="#1B4327" />
                      <circle cx="266" cy="142" r="2.5" fill="#9E3B24" />
                    </g>
                  </svg>

                  {/* Step Progress Strip */}
                  <div className="w-full max-w-md mt-4 grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className={`h-1.5 rounded-full transition-colors duration-200 ${
                          i <= activePrepStep ? 'bg-[#1B4327]' : 'bg-[#E4E0D6]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-1 text-center">
                  <div>
                    <p className="font-mono text-base font-semibold tabular-nums text-[#171A17]">5:00 min</p>
                    <p className="text-xs text-[#5C615B]">Steep time</p>
                  </div>
                  <div>
                    <p className="font-mono text-base font-semibold tabular-nums text-[#171A17]">280 ml</p>
                    <p className="text-xs text-[#5C615B]">Boiling water</p>
                  </div>
                  <div>
                    <p className="font-mono text-base font-semibold tabular-nums text-[#171A17]">0 pans</p>
                    <p className="text-xs text-[#5C615B]">Stove-free prep</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Student Subscription Plans & Circular / Relief Portals */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#1B4327]">Student Beachhead Plans</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171A17]">
              Weekly flexibility or 30-day savings.
            </h2>
          </div>
          <p className="text-sm text-[#5C615B] max-w-md">
            No auto-debit card traps. Pay monthly via bKash/Nagad/SSLCommerz, or use 24h WhatsApp renewal links and campus COD for weekly boxes.
          </p>
        </div>

        {/* Clean Tabular Plan Grid */}
        <div className="bg-white border border-[#E4E0D6] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E0D6] bg-[#FAFAF7] text-xs font-medium text-[#5C615B]">
                  <th className="py-4 px-5">Plan</th>
                  <th className="py-4 px-5">Delivery Cadence</th>
                  <th className="py-4 px-5">Contents</th>
                  <th className="py-4 px-5 text-right">Price (BDT)</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E0D6] text-sm">
                {PLANS.map((plan) => (
                  <tr key={plan.id} className="hover:bg-[#FAFAF7]/70 transition-colors">
                    <td className="py-4 px-5">
                      <p className="font-semibold text-[#171A17]">{plan.name}</p>
                      <p className="text-xs text-[#5C615B]">{plan.perPackNote}</p>
                    </td>
                    <td className="py-4 px-5 text-[#5C615B]">{plan.cadenceLabel}</td>
                    <td className="py-4 px-5 text-[#171A17]">{plan.contentsLabel}</td>
                    <td className="py-4 px-5 text-right font-mono font-semibold tabular-nums text-[#171A17]">
                      Tk {plan.priceBdt.toLocaleString()}
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectPlanAndGo(plan.id)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Select Plan
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3.5 bg-[#FAFAF7] border-t border-[#E4E0D6] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5C615B]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <Timer className="w-3.5 h-3.5 text-[#1B4327]" /> Fixed Sun &amp; Wed Bashundhara drops
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#1B4327]" /> 1-click midterm &amp; Eid semester pause
              </span>
            </div>
            {freeVegCredits > 0 && (
              <span className="font-medium text-[#1B4327]">
                You have {freeVegCredits} Return-10 free Veg pack credit ready at checkout
              </span>
            )}
          </div>
        </div>

        {/* Two Cross-Portal Editorial Callouts: Return-10 & One-Chula Shelter Pack */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E4E0D6] rounded-xl p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1B4327]">
                <RotateCcw className="w-4 h-4" />
                <span>Circular Campus Packaging</span>
              </div>
              <h3 className="text-2xl font-semibold text-[#171A17]">
                Return-10 Campus Recycling Card
              </h3>
              <p className="text-sm text-[#5C615B] leading-relaxed">
                Drop clean, empty kraft pouches at IUB Main Gate or NSU Plaza and scan the bin QR code. Every 10 stamps automatically unlocks a free Veg pack credit (Tk 65) on your next subscription box.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('/recycle')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#171A17] bg-[#F4F1EA] hover:bg-[#E8DEC8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Stamp Card &amp; QR Check-In
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E4E0D6] rounded-xl p-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-28 sm:w-32 shrink-0 bg-[#F4F1EA] rounded-lg p-3 flex items-center justify-center">
              <ProductImage
                src={ASSETS.shelterPack}
                alt="ReServe 5 kg One-Chula Shelter Pack"
                fallbackTitle="5 kg Shelter Pack"
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2 text-xs font-medium text-[#B57D14]">
                <ShieldCheck className="w-4 h-4" />
                <span>Bangladesh Bank SFD Circular 01 · Sec 6.5.1</span>
              </div>
              <h3 className="text-2xl font-semibold text-[#171A17]">
                5 kg One-Chula Shelter Packs
              </h3>
              <p className="text-sm text-[#5C615B] leading-relaxed">
                50–55 hot communal meals in 10–12 minutes on a single stove, complete with Halotab water purification tablets. EX-VAT quotes for disaster NGOs and scheduled bank CSR teams.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/relief')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Request CSR &amp; NGO Quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Timer,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CatalogProduct,
  FlavorId,
  PlanId,
  PLANS,
  ProductCategory,
  PRODUCTS,
  SHELTER_PACK_DESCRIPTION,
  WHATSAPP_CATALOG_URL,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { AppRoute } from '../lib/router';
import { ProductImage } from '../components/ProductImage';
import { OrbitalHero } from '../components/OrbitalHero';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onSelectPlanAndGo: (planId: PlanId, focusFlavor?: FlavorId) => void;
}

const PREP_STEPS = [
  {
    index: '01',
    title: 'Tear & pour into a mug or bowl',
    timeRange: '0:00 – 0:30',
    waterMl: '110–115g dry mix',
    detail:
      'Empty one pouch of pre-gelatinized aged rice, roasted moong dal, rescued dehydrated winter vegetables, and the sealed oil-phase spice paste sachet into any hostel bowl.',
  },
  {
    index: '02',
    title: 'Add boiling kettle water',
    timeRange: '0:30 – 1:00',
    waterMl: 'Boiling water at 95–100°C',
    detail:
      'Pour straight from your electric kettle until water sits just above the grains. Stir once to release the achari mango, naga-shorisha, ghee-jeera, or murgi bhuna paste.',
  },
  {
    index: '03',
    title: 'Cover for 5 minutes, stir & eat hot',
    timeRange: '1:00 – 5:00',
    waterMl: 'Ready · ~330g hot meal',
    detail:
      'Cover tightly and let steam rehydrate the grains and vegetables completely. Fluff with a spoon for a hot ~330g bhuna khichuri meal—no fridge, no stove, no pan to scrub.',
  },
] as const;

type FilterOption = 'all' | ProductCategory;

const FILTER_TABS: { id: FilterOption; label: string; count: number }[] = [
  { id: 'all', label: 'All Products', count: PRODUCTS.length },
  {
    id: 'single',
    label: 'Individual Packs',
    count: PRODUCTS.filter((p) => p.category === 'single').length,
  },
  {
    id: 'weekly-box',
    label: 'Weekly Boxes',
    count: PRODUCTS.filter((p) => p.category === 'weekly-box').length,
  },
  {
    id: 'monthly-plan',
    label: 'Monthly Plans',
    count: PRODUCTS.filter((p) => p.category === 'monthly-plan').length,
  },
  {
    id: 'relief',
    label: 'NGO & CSR Relief',
    count: PRODUCTS.filter((p) => p.category === 'relief').length,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectPlanAndGo }) => {
  const { impact, freeVegCredits } = useStore();
  const [activePrepStep, setActivePrepStep] = useState<number>(0);
  const [categoryFilter, setCategoryFilter] = useState<FilterOption>('all');
  const [detailProduct, setDetailProduct] = useState<CatalogProduct | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);

  const currentStep = PREP_STEPS[activePrepStep];

  const filteredProducts = useMemo(() => {
    if (categoryFilter === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === categoryFilter);
  }, [categoryFilter]);

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProductAction = (product: CatalogProduct) => {
    setDetailProduct(null);
    if (product.targetRoute === '/subscribe' && product.planId) {
      onSelectPlanAndGo(product.planId, product.flavorId);
    } else {
      onNavigate(product.targetRoute);
    }
  };

  return (
    <div className="bg-[#FCFCFA]">
      {/* 1. Autopilot-Inspired Dark Orbital Hero with ReServe Logo Centerpiece */}
      <OrbitalHero
        onNavigate={onNavigate}
        onSelectPlanAndGo={onSelectPlanAndGo}
        onScrollToDetails={scrollToDetails}
      />

      {/* 2. Stark Live Impact Readout Strip */}
      <section className="border-b border-[#E4E0D6] bg-[#FCFCFA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E0D6]">
          <div className="py-10 md:pr-8 space-y-1.5">
            <p className="text-xs font-medium text-[#5C615B]">Meals Delivered</p>
            <p className="font-mono text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight text-[#121513]">
              {impact.mealsDelivered.toLocaleString()}
            </p>
            <p className="text-xs text-[#5C615B]">
              Student boxes across IUB, NSU &amp; Bashundhara R/A
            </p>
          </div>

          <div className="py-10 md:px-8 space-y-1.5">
            <p className="text-xs font-medium text-[#5C615B]">Winter Vegetables Rescued</p>
            <p className="font-mono text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight text-[#1B4327]">
              {impact.winterVegRescuedKg.toLocaleString()}
              <span className="text-xl font-normal text-[#5C615B] ml-1.5">kg</span>
            </p>
            <p className="text-xs text-[#5C615B]">
              Grade-B surplus dehydrated from Bogura &amp; Rangpur farms
            </p>
          </div>

          <div className="py-10 md:pl-8 space-y-1.5">
            <p className="text-xs font-medium text-[#5C615B]">Kraft Pouches Recycled</p>
            <p className="font-mono text-4xl sm:text-5xl font-semibold tabular-nums tracking-tight text-[#BA7E11]">
              {impact.pouchesRecycled.toLocaleString()}
            </p>
            <p className="text-xs text-[#5C615B]">
              Collected at campus Return-10 drop bins
            </p>
          </div>
        </div>
      </section>

      {/* 3. Full Catalog: All 10 Official ReServe Products */}
      <section
        ref={detailsRef}
        className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#E4E0D6] pb-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[#1B4327]">Complete ReServe Catalog</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#121513]">
              All 10 campus &amp; relief products.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter products by category">
            {FILTER_TABS.map((tab) => {
              const active = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1B4327] border-[#1B4327] text-white'
                      : 'bg-white border-[#E4E0D6] text-[#5C615B] hover:text-[#121513] hover:border-[#BDB6A6]'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const effectivePrice = product.salePriceBdt ?? product.priceBdt;
            const savings = product.salePriceBdt
              ? product.priceBdt - product.salePriceBdt
              : 0;

            return (
              <article
                key={product.id}
                className="group bg-white border border-[#E4E0D6] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => setDetailProduct(product)}
                  className="aspect-square bg-[#F4F1EA] p-6 flex items-center justify-center overflow-hidden cursor-pointer text-left"
                  aria-label={`View full details for ${product.name}`}
                >
                  <ProductImage
                    src={product.image}
                    alt={product.name}
                    fallbackTitle={product.shortName}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#5C615B]">
                      <span className="font-mono tabular-nums text-[#121513]">
                        {String(product.order).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Origin: {product.origin}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailProduct(product)}
                      className="text-left font-sans text-base font-semibold text-[#121513] leading-snug hover:text-[#1B4327] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </button>

                    <p className="text-xs text-[#5C615B] leading-relaxed">
                      {product.shortSummary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E4E0D6] space-y-3">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <p className="font-mono text-lg font-semibold tabular-nums text-[#121513]">
                            Tk {effectivePrice.toLocaleString()}
                          </p>
                          {product.salePriceBdt && (
                            <p className="font-mono text-xs tabular-nums line-through text-[#868B85]">
                              Tk {product.priceBdt.toLocaleString()}
                            </p>
                          )}
                        </div>
                        <p className="text-xs text-[#5C615B]">
                          {savings > 0 ? `Save Tk ${savings} · ` : ''}
                          {product.priceCaption}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleProductAction(product)}
                        className="flex-1 py-2 px-3 text-xs font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {product.ctaLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailProduct(product)}
                        className="py-2 px-3 text-xs font-semibold text-[#121513] bg-[#F4F1EA] hover:bg-[#E8DEC8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Dark High-Contrast Subscription Matrix (All 5 Plans) */}
      <section className="bg-[#0B0D0C] text-[#FCFCFA] py-20 sm:py-24 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#3FA663]">Student Beachhead Plans</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FCFCFA]">
                Weekly boxes &amp; 4-week savings.
              </h2>
            </div>
            <p className="text-sm text-[#A7ACA8] max-w-md">
              Free batched weekly delivery to IUB Gate 1, NSU Plaza, and Bashundhara R/A hostels. Pause any week 24 hours ahead via WhatsApp.
            </p>
          </div>

          <div className="bg-[#121614] border border-white/12 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-medium text-[#9FB0A4]">
                    <th className="py-4 px-6">Box / Plan</th>
                    <th className="py-4 px-6">Delivery</th>
                    <th className="py-4 px-6">Contents</th>
                    <th className="py-4 px-6 text-right">Price (BDT)</th>
                    <th className="py-4 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {PLANS.map((plan) => (
                    <tr key={plan.id} className="hover:bg-white/[0.03] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3.5">
                          <div className="w-14 h-12 shrink-0 rounded-lg bg-[#F4F1EA] p-1.5 flex items-center justify-center">
                            <ProductImage
                              src={plan.image}
                              alt={plan.name}
                              fallbackTitle={plan.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-[#FCFCFA]">
                              {plan.name}
                              {plan.popular && (
                                <span className="ml-2 text-xs font-medium text-[#3FA663]">
                                  · Popular
                                </span>
                              )}
                            </p>
                            <p className="text-xs text-[#9FB0A4]">{plan.perPackNote}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-[#A7ACA8] whitespace-nowrap">
                        {plan.cadenceLabel}
                      </td>
                      <td className="py-4 px-6 text-[#E4E7E4]">{plan.contentsLabel}</td>
                      <td className="py-4 px-6 text-right font-mono tabular-nums whitespace-nowrap">
                        {plan.originalPriceBdt && (
                          <span className="block text-xs line-through text-[#7E8580]">
                            Tk {plan.originalPriceBdt.toLocaleString()}
                          </span>
                        )}
                        <span className="text-base font-semibold text-[#FCFCFA]">
                          Tk {plan.priceBdt.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectPlanAndGo(plan.id)}
                          className="px-4 py-2 text-xs font-semibold text-[#0B0D0C] bg-[#FCFCFA] hover:bg-[#EAE7DF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Select Plan
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A7ACA8]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <Timer className="w-3.5 h-3.5 text-[#3FA663]" /> Fixed Sun &amp; Wed Bashundhara drops
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#3FA663]" /> Return 10 dry pouches = 1 free Veg pack
                </span>
              </div>
              {freeVegCredits > 0 && (
                <span className="font-medium text-[#3FA663]">
                  {freeVegCredits} Return-10 free Veg credit ready at checkout
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5-Minute Kettle Prep Walkthrough */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24">
        <div className="bg-[#F4F1EA] border border-[#E4E0D6] rounded-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#1B4327]">5-Minute Kettle Prep</p>
                <h2 className="text-3xl font-semibold tracking-tight text-[#121513]">
                  Designed for dorm desks, not full kitchens.
                </h2>
                <p className="text-sm text-[#5C615B] leading-relaxed">
                  Pre-gelatinized aged rice, roasted moong dal, rescued Bangladeshi winter vegetables, and a sealed oil-phase spice paste sachet rehydrate into a hot ~330g meal with zero fridge needed.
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
                          ? 'bg-white border-[#1B4327] text-[#121513]'
                          : 'bg-transparent border-transparent hover:bg-white/60 text-[#5C615B]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-sans text-sm font-semibold text-[#121513]">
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

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E4E0D6] rounded-xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between text-xs text-[#5C615B] border-b border-[#E4E0D6] pb-4">
                  <span className="font-medium text-[#121513]">
                    Step {currentStep.index} of 03 · {currentStep.title}
                  </span>
                  <span className="font-mono tabular-nums text-[#1B4327] font-semibold">
                    {currentStep.waterMl}
                  </span>
                </div>

                <div className="relative bg-[#FCFCFA] border border-[#E4E0D6] rounded-lg p-6 sm:p-8 flex flex-col items-center justify-center min-h-[250px]">
                  <svg viewBox="0 0 420 200" className="w-full max-w-md h-auto" aria-hidden="true">
                    <line x1="24" y1="176" x2="396" y2="176" stroke="#D8D2C5" strokeWidth="1.5" />
                    <g
                      style={{
                        transform: activePrepStep === 1 ? 'translate(34px, -18px) rotate(24deg)' : 'translate(0px, 0px)',
                        transformOrigin: '105px 120px',
                        transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <rect x="64" y="80" width="66" height="86" rx="10" fill="#F4F1EA" stroke="#121513" strokeWidth="2" />
                      <path d="M130 92 L148 84 L130 106 Z" fill="#F4F1EA" stroke="#121513" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M64 94 C44 94 44 146 64 146" fill="none" stroke="#121513" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="72" y1="80" x2="122" y2="80" stroke="#1B4327" strokeWidth="4" strokeLinecap="round" />
                      <rect x="78" y="102" width="10" height="44" rx="5" fill="#E4E0D6" />
                      <rect x="80" y={activePrepStep >= 1 ? 124 : 108} width="6" height={activePrepStep >= 1 ? 20 : 36} rx="3" fill="#BA7E11" />
                      <rect x="58" y="166" width="78" height="10" rx="3" fill="#121513" />
                    </g>

                    {activePrepStep === 1 && (
                      <path
                        d="M174 102 Q212 106 232 132"
                        fill="none"
                        stroke="#BA7E11"
                        strokeWidth="3.5"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                      />
                    )}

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
                        <circle cx="240" cy="112" r="2.5" fill="#BA7E11" />
                        <circle cx="250" cy="122" r="2.5" fill="#1B4327" />
                        <circle cx="236" cy="126" r="2" fill="#BA7E11" />
                        <circle cx="246" cy="104" r="2" fill="#5C615B" />
                      </g>
                    )}

                    {activePrepStep === 2 && (
                      <g stroke="#1B4327" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7">
                        <path d="M242 98 C236 84 248 74 242 60" />
                        <path d="M266 92 C260 76 272 66 266 50" />
                        <path d="M290 98 C284 84 296 74 290 60" />
                      </g>
                    )}

                    <g>
                      {activePrepStep === 2 && (
                        <g>
                          <path d="M206 116 L326 116" stroke="#1B4327" strokeWidth="3.5" strokeLinecap="round" />
                          <path d="M254 116 C254 108 278 108 278 116" fill="none" stroke="#1B4327" strokeWidth="2.5" />
                        </g>
                      )}
                      <path
                        d="M210 124 L322 124 C320 156 298 174 266 174 C234 174 212 156 210 124 Z"
                        fill="#FFFFFF"
                        stroke="#121513"
                        strokeWidth="2"
                      />
                      <path
                        d={
                          activePrepStep === 0
                            ? 'M222 146 Q266 138 310 146 C305 162 288 170 266 170 C244 170 227 162 222 146 Z'
                            : 'M216 134 Q266 128 316 134 C312 158 292 170 266 170 C240 170 220 158 216 134 Z'
                        }
                        fill={activePrepStep === 2 ? '#C98F1E' : '#DFC280'}
                        opacity="0.85"
                      />
                      <circle cx="248" cy="148" r="3" fill="#1B4327" />
                      <circle cx="282" cy="152" r="3" fill="#1B4327" />
                      <circle cx="266" cy="142" r="2.5" fill="#9E3B24" />
                    </g>
                  </svg>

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
                    <p className="font-mono text-base font-semibold tabular-nums text-[#121513]">5:00 min</p>
                    <p className="text-xs text-[#5C615B]">Steep time</p>
                  </div>
                  <div>
                    <p className="font-mono text-base font-semibold tabular-nums text-[#121513]">~330g</p>
                    <p className="text-xs text-[#5C615B]">Hot meal yield</p>
                  </div>
                  <div>
                    <p className="font-mono text-base font-semibold tabular-nums text-[#121513]">0 pans</p>
                    <p className="text-xs text-[#5C615B]">No fridge needed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Return-10 & CSR Relief Portal Entry Cards */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E4E0D6] rounded-xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#1B4327]">
                <RotateCcw className="w-4 h-4" />
                <span>Circular Campus Packaging</span>
              </div>
              <h3 className="text-2xl font-semibold text-[#121513]">
                Return-10 Campus Recycling Card
              </h3>
              <p className="text-sm text-[#5C615B] leading-relaxed">
                Drop 10 empty dry pouches at IUB or NSU campus bins and scan the bin QR code for 1 free Veg pack (Tk 65 credit). Return all 20 pouches on Monthly Hostel Heavy to unlock 2 free Veg packs.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('/recycle')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#121513] bg-[#F4F1EA] hover:bg-[#E8DEC8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Open Stamp Card &amp; QR Check-In
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E4E0D6] rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-28 sm:w-32 shrink-0 bg-[#F4F1EA] rounded-lg p-3 flex items-center justify-center">
              <ProductImage
                src={ASSETS.shelterPack}
                alt="ReServe 5 kg One-Chula Shelter Pack"
                fallbackTitle="5 kg Shelter Pack"
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2 text-xs font-medium text-[#BA7E11]">
                <ShieldCheck className="w-4 h-4" />
                <span>Bangladesh Bank SFD Circular 01 · Sec 6.5.1</span>
              </div>
              <h3 className="text-2xl font-semibold text-[#121513]">
                5 kg One-Chula Shelter Pack
              </h3>
              <p className="text-sm text-[#5C615B] leading-relaxed">
                {SHELTER_PACK_DESCRIPTION.slice(0, 215)}...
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

      {/* Product Detail Modal with Full Exact Description */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={() => setDetailProduct(null)}
        >
          <div
            className="bg-white border border-[#E4E0D6] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-5 bg-[#F4F1EA] p-6 flex items-center justify-center">
              <ProductImage
                src={detailProduct.image}
                alt={detailProduct.name}
                fallbackTitle={detailProduct.shortName}
                className="w-full max-h-64 object-contain"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs text-[#5C615B]">
                    {String(detailProduct.order).padStart(2, '0')} · {detailProduct.categoryLabel} · Country of Origin: {detailProduct.origin}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDetailProduct(null)}
                    aria-label="Close product details"
                    className="p-1 text-[#5C615B] hover:text-[#121513] rounded-md cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="product-modal-title"
                  className="font-sans text-xl font-semibold text-[#121513] leading-snug"
                >
                  {detailProduct.name}
                </h3>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-2xl font-semibold tabular-nums text-[#121513]">
                    Tk {(detailProduct.salePriceBdt ?? detailProduct.priceBdt).toLocaleString()}
                  </span>
                  {detailProduct.salePriceBdt && (
                    <span className="font-mono text-sm tabular-nums line-through text-[#868B85]">
                      Tk {detailProduct.priceBdt.toLocaleString()}
                    </span>
                  )}
                  <span className="text-xs text-[#1B4327] font-medium">
                    {detailProduct.priceCaption}
                  </span>
                </div>

                <p className="text-sm text-[#3E433E] leading-relaxed">
                  {detailProduct.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E4E0D6] flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleProductAction(detailProduct)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {detailProduct.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={WHATSAPP_CATALOG_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-sm font-semibold text-[#121513] bg-[#F4F1EA] hover:bg-[#E8DEC8] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarClock,
  Check,
  MapPin,
  MessageCircle,
  Minus,
  PauseCircle,
  PlayCircle,
  Plus,
  RotateCcw,
  SkipForward,
  Wallet,
} from 'lucide-react';
import {
  Cadence,
  DELIVERY_LOCATIONS,
  DeliveryLocationId,
  DietMode,
  DROP_WINDOWS,
  DropWindowId,
  FLAVORS,
  FlavorId,
  getDefaultFlavorMix,
  PAYMENT_METHODS,
  PaymentMethodId,
  PlanId,
  PLANS,
  WHATSAPP_CATALOG_URL,
} from '../data/catalog';
import { ActiveSubscription, useStore } from '../context/StoreContext';
import { ProductImage } from '../components/ProductImage';

interface SubscribePageProps {
  initialPlanId?: PlanId;
  initialFocusFlavor?: FlavorId;
}

const PAUSE_REASONS = [
  'Midterm / Final Exam Week',
  'Eid Holiday Break',
  'Semester Break (Visiting Home)',
  'Short Travel / Other',
] as const;

export const SubscribePage: React.FC<SubscribePageProps> = ({
  initialPlanId = 'weekly-veg',
  initialFocusFlavor,
}) => {
  const {
    student,
    freeVegCredits,
    subscriptions,
    createSubscription,
    skipNextWeek,
    pauseSubscription,
    resumeSubscription,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'builder' | 'manage'>('builder');

  const initialPlan = PLANS.find((p) => p.id === initialPlanId) ?? PLANS[0];
  const [cadence, setCadence] = useState<Cadence>(initialPlan.cadence);
  const [dietMode, setDietMode] = useState<DietMode>(initialPlan.dietMode);
  const [monthlyDispatchMode, setMonthlyDispatchMode] = useState<
    'four-weekly-drops' | 'single-drop'
  >('four-weekly-drops');

  const selectedPlan = useMemo(() => {
    return (
      PLANS.find((p) => p.cadence === cadence && p.dietMode === dietMode) ?? PLANS[0]
    );
  }, [cadence, dietMode]);

  const [flavorMix, setFlavorMix] = useState<Record<FlavorId, number>>(() => {
    const base = getDefaultFlavorMix(initialPlan);
    if (initialFocusFlavor && initialFocusFlavor !== 'murgi' && initialPlan.vegPacks > 0) {
      return {
        achari: initialFocusFlavor === 'achari' ? Math.min(2, initialPlan.vegPacks) : 1,
        naga: initialFocusFlavor === 'naga' ? Math.min(2, initialPlan.vegPacks) : 1,
        gheeJeera:
          initialFocusFlavor === 'gheeJeera' ? Math.min(2, initialPlan.vegPacks) : 1,
        murgi: initialPlan.chickenPacks,
      };
    }
    return base;
  });

  // Sync mix whenever selected plan changes
  useEffect(() => {
    setFlavorMix(getDefaultFlavorMix(selectedPlan));
  }, [selectedPlan]);

  const [locationId, setLocationId] = useState<DeliveryLocationId>('iub-gate');
  const [residentialDetail, setResidentialDetail] = useState('');
  const [dropWindowId, setDropWindowId] = useState<DropWindowId>('sun-eve');
  const [paymentMethodId, setPaymentMethodId] = useState<PaymentMethodId>('bkash');
  const [paymentRef, setPaymentRef] = useState('');
  const [studentName, setStudentName] = useState(student?.name ?? '');
  const [whatsappPhone, setWhatsappPhone] = useState(student?.whatsapp ?? '');
  const [applyCredit, setApplyCredit] = useState(freeVegCredits > 0);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedSub, setConfirmedSub] = useState<ActiveSubscription | null>(null);

  // Pause modal/inline state for existing subscriptions
  const [pausingSubId, setPausingSubId] = useState<string | null>(null);
  const [pauseReason, setPauseReason] = useState<string>(PAUSE_REASONS[0]);
  const [resumeDate, setResumeDate] = useState('2027-01-18');

  // Ensure chosen payment method stays valid for cadence & location
  useEffect(() => {
    const currentLocation = DELIVERY_LOCATIONS.find((l) => l.id === locationId);
    if (paymentMethodId === 'campus-cod' && !currentLocation?.supportsCod) {
      setPaymentMethodId('bkash');
    }
    if (paymentMethodId === 'whatsapp-renewal' && cadence === 'monthly') {
      setPaymentMethodId('bkash');
    }
  }, [locationId, cadence, paymentMethodId]);

  const vegCount = flavorMix.achari + flavorMix.naga + flavorMix.gheeJeera;
  const chickenCount = flavorMix.murgi;
  const isMixComplete =
    vegCount === selectedPlan.vegPacks && chickenCount === selectedPlan.chickenPacks;

  const adjustFlavor = (id: FlavorId, delta: number) => {
    setFlavorMix((prev) => {
      const nextVal = prev[id] + delta;
      if (nextVal < 0) return prev;
      if (id === 'murgi') {
        if (nextVal > selectedPlan.chickenPacks) return prev;
        return { ...prev, murgi: nextVal };
      }
      const nextVegTotal =
        (id === 'achari' ? nextVal : prev.achari) +
        (id === 'naga' ? nextVal : prev.naga) +
        (id === 'gheeJeera' ? nextVal : prev.gheeJeera);
      if (nextVegTotal > selectedPlan.vegPacks) return prev;
      return { ...prev, [id]: nextVal };
    });
  };

  const creditDiscount = applyCredit && freeVegCredits > 0 ? 65 : 0;
  const finalTotal = Math.max(0, selectedPlan.priceBdt - creditDiscount);
  const selectedLocation =
    DELIVERY_LOCATIONS.find((l) => l.id === locationId) ?? DELIVERY_LOCATIONS[0];
  const selectedWindow =
    DROP_WINDOWS.find((w) => w.id === dropWindowId) ?? DROP_WINDOWS[0];
  const selectedPayment =
    PAYMENT_METHODS.find((m) => m.id === paymentMethodId) ?? PAYMENT_METHODS[0];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!isMixComplete) {
      setFormError(
        `Please assign all ${selectedPlan.vegPacks} Veg packs${
          selectedPlan.chickenPacks > 0 ? ` and ${selectedPlan.chickenPacks} Chicken packs` : ''
        } before confirming.`
      );
      return;
    }
    if (!studentName.trim()) {
      setFormError('Please enter your name for campus pickup or block delivery.');
      return;
    }
    if (whatsappPhone.trim().length < 10) {
      setFormError('Please enter a valid 11-digit Bangladeshi WhatsApp / mobile number.');
      return;
    }
    if (locationId === 'bashundhara-block' && !residentialDetail.trim()) {
      setFormError('Please specify your Bashundhara R/A Block, Road, and House number.');
      return;
    }

    const created = createSubscription({
      planId: selectedPlan.id,
      monthlyDispatchMode: cadence === 'monthly' ? monthlyDispatchMode : undefined,
      flavorMix,
      locationId,
      residentialDetail:
        locationId === 'bashundhara-block' ? residentialDetail.trim() : undefined,
      dropWindowId,
      paymentMethodId,
      paymentRef: paymentRef.trim() || undefined,
      applyFreeVegCredit: applyCredit && freeVegCredits > 0,
      studentName: studentName.trim(),
      whatsappPhone: whatsappPhone.trim(),
    });

    setConfirmedSub(created);
    setApplyCredit(false);
    setPaymentRef('');
  };

  const buildWhatsappHref = (_sub: ActiveSubscription) => {
    return WHATSAPP_CATALOG_URL;
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 space-y-10">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E4E0D6] pb-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-medium text-[#1B4327]">
            Bashundhara R/A · Zero-Burn Batched Deliveries
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171A17]">
            Subscribe &amp; Build-Your-Box
          </h1>
          <p className="text-sm sm:text-base text-[#5C615B]">
            Choose weekly flexibility or 30-day savings, mix your flavors, and pick a Sunday or Wednesday Bashundhara drop window.
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 bg-[#F4F1EA] border border-[#E4E0D6] rounded-lg self-start md:self-auto"
          role="tablist"
          aria-label="Subscription section"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'builder'}
            onClick={() => setActiveTab('builder')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'builder'
                ? 'bg-white text-[#171A17] shadow-xs'
                : 'text-[#5C615B] hover:text-[#171A17]'
            }`}
          >
            Build Your Box
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'manage'}
            onClick={() => setActiveTab('manage')}
            className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'manage'
                ? 'bg-white text-[#171A17] shadow-xs'
                : 'text-[#5C615B] hover:text-[#171A17]'
            }`}
          >
            My Plans &amp; Break Controls ({subscriptions.length})
          </button>
        </div>
      </div>

      {activeTab === 'manage' ? (
        /* Semester-Break Controls & Active Subscriptions */
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-[#171A17]">
                Semester-Break &amp; Weekly Skip Controls
              </h2>
              <p className="text-sm text-[#5C615B]">
                Midterms, Eid holidays, or heading home? Skip a drop or pause in one click so you keep your Return-10 balance and never lose your slot.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setConfirmedSub(null);
                setActiveTab('builder');
              }}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
            >
              Add Another Box
            </button>
          </div>

          {subscriptions.length === 0 ? (
            <div className="bg-white border border-[#E4E0D6] rounded-xl p-10 text-center space-y-4">
              <p className="text-base font-medium text-[#171A17]">
                No active student boxes yet.
              </p>
              <p className="text-sm text-[#5C615B]">
                Build your first Bashundhara R/A weekly or monthly box to manage drop schedules here.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('builder')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4327] rounded-md cursor-pointer"
              >
                Start Building Your Box
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {subscriptions.map((sub) => {
                const loc = DELIVERY_LOCATIONS.find((l) => l.id === sub.locationId);
                const pay = PAYMENT_METHODS.find((p) => p.id === sub.paymentMethodId);
                const isPausingThis = pausingSubId === sub.id;

                return (
                  <div
                    key={sub.id}
                    className="bg-white border border-[#E4E0D6] rounded-xl p-6 space-y-5"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-[#E4E0D6]">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C615B]">
                          <span className="font-mono font-medium text-[#171A17]">{sub.id}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold ${
                              sub.status === 'active'
                                ? 'text-[#1B4327]'
                                : sub.status === 'skipped-next'
                                  ? 'text-[#B57D14]'
                                  : 'text-[#5C615B]'
                            }`}
                          >
                            {sub.status === 'active'
                              ? 'Active Schedule'
                              : sub.status === 'skipped-next'
                                ? 'Next Drop Skipped'
                                : 'Paused for Break'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{pay?.label}</span>
                        </div>

                        <h3 className="font-sans text-xl font-semibold text-[#171A17]">
                          {sub.planName}
                        </h3>

                        <p className="text-sm text-[#5C615B]">
                          Next drop: <span className="text-[#171A17] font-medium">{sub.nextDropLabel}</span>
                          {' · '}
                          {loc?.label}
                          {sub.residentialDetail ? ` (${sub.residentialDetail})` : ''}
                        </p>

                        {sub.pauseReason && (
                          <p className="text-xs text-[#B57D14] font-medium">
                            Note: {sub.pauseReason}
                          </p>
                        )}
                      </div>

                      <div className="text-left lg:text-right shrink-0">
                        <p className="font-mono text-2xl font-semibold tabular-nums text-[#171A17]">
                          Tk {sub.finalPriceBdt.toLocaleString()}
                        </p>
                        <p className="text-xs text-[#5C615B]">
                          {sub.cadence === 'weekly' ? 'Per weekly drop' : '30-day prepaid cycle'}
                          {sub.creditAppliedBdt > 0 ? ` (Tk ${sub.creditAppliedBdt} Return-10 applied)` : ''}
                        </p>
                      </div>
                    </div>

                    {/* Flavor Mix Summary */}
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5C615B]">
                        <span className="font-semibold text-[#171A17]">Flavor mix:</span>
                        {FLAVORS.filter((f) => sub.flavorMix[f.id] > 0).map((f) => (
                          <span key={f.id} className="font-mono tabular-nums">
                            {sub.flavorMix[f.id]}× {f.shortName}
                          </span>
                        ))}
                      </div>

                      {/* One-Click Break Controls */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        {sub.status === 'active' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => skipNextWeek(sub.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#171A17] bg-[#F4F1EA] hover:bg-[#E8DEC8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <SkipForward className="w-3.5 h-3.5" />
                              Skip Next Week
                            </button>
                            <button
                              type="button"
                              onClick={() => setPausingSubId(isPausingThis ? null : sub.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#171A17] border border-[#E4E0D6] hover:border-[#171A17] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <PauseCircle className="w-3.5 h-3.5" />
                              Pause for Semester / Eid
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => resumeSubscription(sub.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <PlayCircle className="w-3.5 h-3.5" />
                            Resume Deliveries
                          </button>
                        )}

                        <a
                          href={buildWhatsappHref(sub)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1B4327] border border-[#1B4327]/30 hover:bg-[#1B4327]/5 rounded-md transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp Link
                        </a>
                      </div>
                    </div>

                    {/* Inline Semester Pause Form */}
                    {isPausingThis && (
                      <div className="pt-4 border-t border-[#E4E0D6] bg-[#FAFAF7] -mx-6 -mb-6 px-6 py-5 rounded-b-xl space-y-4">
                        <p className="text-sm font-semibold text-[#171A17]">
                          Pause deliveries during exam week, Eid, or semester break
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <label className="block space-y-1.5">
                            <span className="text-xs font-medium text-[#5C615B]">Break Reason</span>
                            <select
                              value={pauseReason}
                              onChange={(e) => setPauseReason(e.target.value)}
                              className="w-full px-3 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                            >
                              {PAUSE_REASONS.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </select>
                          </label>
                          <label className="block space-y-1.5">
                            <span className="text-xs font-medium text-[#5C615B]">Auto-Resume Date</span>
                            <input
                              type="date"
                              value={resumeDate}
                              onChange={(e) => setResumeDate(e.target.value)}
                              className="w-full px-3 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] font-mono focus:outline-2 focus:outline-[#1B4327]"
                            />
                          </label>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              pauseSubscription(sub.id, pauseReason, resumeDate);
                              setPausingSubId(null);
                            }}
                            className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md cursor-pointer"
                          >
                            Confirm Pause
                          </button>
                          <button
                            type="button"
                            onClick={() => setPausingSubId(null)}
                            className="px-4 py-2 text-xs font-medium text-[#5C615B] hover:text-[#171A17] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : confirmedSub ? (
        /* Order Confirmation Receipt */
        <section className="max-w-3xl mx-auto bg-white border border-[#E4E0D6] rounded-xl p-7 sm:p-10 space-y-7">
          <div className="space-y-2 border-b border-[#E4E0D6] pb-6">
            <p className="text-sm font-semibold text-[#1B4327]">
              Subscription Confirmed · {confirmedSub.id}
            </p>
            <h2 className="text-3xl font-semibold text-[#171A17]">
              Your ReServe box is scheduled for Bashundhara drop.
            </h2>
            <p className="text-sm text-[#5C615B]">
              We queued a confirmation for <span className="font-mono text-[#171A17]">{confirmedSub.whatsappPhone}</span>. Your impact counter on the homepage has been updated with {PLANS.find((p) => p.id === confirmedSub.planId)?.totalPacks} rescued-veg meals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">Selected Plan</p>
              <p className="font-semibold text-[#171A17]">{confirmedSub.planName}</p>
              <p className="text-xs text-[#5C615B]">
                {confirmedSub.cadence === 'monthly'
                  ? confirmedSub.monthlyDispatchMode === 'single-drop'
                    ? '1× Monthly drop (4 flat-pack boxes)'
                    : '4 Weekly batched drops'
                  : 'Weekly delivery cadence'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">Delivery Slot &amp; Drop Point</p>
              <p className="font-semibold text-[#171A17]">{confirmedSub.nextDropLabel}</p>
              <p className="text-xs text-[#5C615B]">
                {DELIVERY_LOCATIONS.find((l) => l.id === confirmedSub.locationId)?.label}
                {confirmedSub.residentialDetail ? ` — ${confirmedSub.residentialDetail}` : ''}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">Flavor Mix</p>
              <div className="space-y-0.5 text-xs text-[#171A17] font-mono tabular-nums">
                {FLAVORS.filter((f) => confirmedSub.flavorMix[f.id] > 0).map((f) => (
                  <p key={f.id}>
                    {confirmedSub.flavorMix[f.id]}× {f.name}
                  </p>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#5C615B]">Payment Method &amp; Total</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-[#171A17]">
                Tk {confirmedSub.finalPriceBdt.toLocaleString()}
              </p>
              <p className="text-xs text-[#5C615B]">
                {PAYMENT_METHODS.find((m) => m.id === confirmedSub.paymentMethodId)?.label}
                {confirmedSub.paymentRef ? ` · Ref: ${confirmedSub.paymentRef}` : ''}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E4E0D6] flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsappHref(confirmedSub)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Send WhatsApp Confirmation
            </a>
            <button
              type="button"
              onClick={() => {
                setConfirmedSub(null);
                setActiveTab('manage');
              }}
              className="px-5 py-2.5 text-sm font-semibold text-[#171A17] bg-[#F4F1EA] hover:bg-[#E8DEC8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Manage Semester-Break Controls
            </button>
            <button
              type="button"
              onClick={() => setConfirmedSub(null)}
              className="px-4 py-2.5 text-sm font-medium text-[#5C615B] hover:text-[#171A17] cursor-pointer"
            >
              Build Another Box
            </button>
          </div>
        </section>
      ) : (
        /* Main Box Builder + Sticky Summary */
        <form onSubmit={handleCheckoutSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: 4 Configurator Steps */}
          <div className="lg:col-span-8 space-y-10">
            {/* Step 1: Cadence & Box Type */}
            <section className="space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-semibold text-[#171A17]">
                  01. Choose Cadence &amp; Box Type
                </h2>
                <span className="text-xs text-[#5C615B]">All 5 student plans</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Cadence Segmented Toggle */}
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[#5C615B]">Delivery Cadence</span>
                  <div className="grid grid-cols-2 p-1 bg-[#F4F1EA] border border-[#E4E0D6] rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setCadence('weekly');
                        if (dietMode === 'hostel-heavy') {
                          setDietMode('flex');
                        }
                      }}
                      className={`py-2.5 px-3 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                        cadence === 'weekly'
                          ? 'bg-white text-[#171A17] shadow-xs'
                          : 'text-[#5C615B] hover:text-[#171A17]'
                      }`}
                    >
                      Weekly
                    </button>
                    <button
                      type="button"
                      onClick={() => setCadence('monthly')}
                      className={`py-2.5 px-3 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                        cadence === 'monthly'
                          ? 'bg-white text-[#171A17] shadow-xs'
                          : 'text-[#5C615B] hover:text-[#171A17]'
                      }`}
                    >
                      Monthly (Save)
                    </button>
                  </div>
                </div>

                {/* Diet Segmented Toggle */}
                <div className="space-y-2">
                  <span className="block text-xs font-medium text-[#5C615B]">Meal Preference</span>
                  <div className="grid grid-cols-2 p-1 bg-[#F4F1EA] border border-[#E4E0D6] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setDietMode('veg')}
                      className={`py-2.5 px-3 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                        dietMode === 'veg'
                          ? 'bg-white text-[#171A17] shadow-xs'
                          : 'text-[#5C615B] hover:text-[#171A17]'
                      }`}
                    >
                      All Veg Box
                    </button>
                    <button
                      type="button"
                      onClick={() => setDietMode('flex')}
                      className={`py-2.5 px-3 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                        dietMode === 'flex' || dietMode === 'hostel-heavy'
                          ? 'bg-white text-[#171A17] shadow-xs'
                          : 'text-[#5C615B] hover:text-[#171A17]'
                      }`}
                    >
                      Mixed (+Chicken)
                    </button>
                  </div>
                </div>
              </div>

              {/* 5 Plan Quick Select Cards with Real Box Images */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PLANS.map((plan) => {
                  const isSelected = plan.id === selectedPlan.id;
                  const isWide = plan.id === 'monthly-hostel-heavy';
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => {
                        setCadence(plan.cadence);
                        setDietMode(plan.dietMode);
                      }}
                      className={`text-left p-4 sm:p-5 rounded-xl border transition-colors duration-150 cursor-pointer flex items-center gap-4 ${
                        isWide ? 'sm:col-span-2' : ''
                      } ${
                        isSelected
                          ? 'bg-white border-[#1B4327] ring-1 ring-[#1B4327]'
                          : 'bg-white border-[#E4E0D6] hover:border-[#BDB6A6]'
                      }`}
                    >
                      <div className="w-20 h-16 shrink-0 bg-[#F4F1EA] rounded-lg p-1.5 flex items-center justify-center">
                        <ProductImage
                          src={plan.image}
                          alt={plan.name}
                          fallbackTitle={plan.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs text-[#5C615B]">
                              {plan.cadenceLabel}
                              {plan.popular ? ' · Popular' : ''}
                            </p>
                            <p className="font-sans text-base font-semibold text-[#171A17]">
                              {plan.name}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            {plan.originalPriceBdt && (
                              <p className="font-mono text-xs tabular-nums line-through text-[#868B85]">
                                Tk {plan.originalPriceBdt.toLocaleString()}
                              </p>
                            )}
                            <p className="font-mono text-lg font-semibold tabular-nums text-[#171A17]">
                              Tk {plan.priceBdt.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <p className="mt-1 text-sm text-[#171A17]">{plan.contentsLabel}</p>
                        <p className="mt-0.5 text-xs text-[#5C615B]">{plan.marginNote}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {cadence === 'monthly' && (
                <div className="bg-[#F4F1EA] border border-[#E4E0D6] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#171A17]">Monthly Dispatch Format</p>
                    <p className="text-xs text-[#5C615B]">
                      Receive 4 weekly campus drops or all 4 flat-pack boxes in one drop.
                    </p>
                  </div>
                  <div className="inline-flex p-1 bg-white border border-[#E4E0D6] rounded-md shrink-0">
                    <button
                      type="button"
                      onClick={() => setMonthlyDispatchMode('four-weekly-drops')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        monthlyDispatchMode === 'four-weekly-drops'
                          ? 'bg-[#1B4327] text-white'
                          : 'text-[#5C615B] hover:text-[#171A17]'
                      }`}
                    >
                      4 Weekly Drops
                    </button>
                    <button
                      type="button"
                      onClick={() => setMonthlyDispatchMode('single-drop')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        monthlyDispatchMode === 'single-drop'
                          ? 'bg-[#1B4327] text-white'
                          : 'text-[#5C615B] hover:text-[#171A17]'
                      }`}
                    >
                      1× Full Monthly Drop
                    </button>
                  </div>
                </div>
              )}
            </section>

            {/* Step 2: Flavor Mix Builder */}
            <section className="space-y-5 pt-6 border-t border-[#E4E0D6]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-[#171A17]">
                    02. Pick Your Flavor Mix
                  </h2>
                  <p className="text-sm text-[#5C615B]">
                    Veg packs selected:{' '}
                    <span className="font-mono font-semibold tabular-nums text-[#171A17]">
                      {vegCount}/{selectedPlan.vegPacks}
                    </span>
                    {selectedPlan.chickenPacks > 0 && (
                      <>
                        {' · '}Chicken packs:{' '}
                        <span className="font-mono font-semibold tabular-nums text-[#171A17]">
                          {chickenCount}/{selectedPlan.chickenPacks}
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setFlavorMix(getDefaultFlavorMix(selectedPlan))}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4327] hover:underline self-start cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset to Balanced Mix
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FLAVORS.map((flavor) => {
                  const isChickenLocked =
                    flavor.category === 'chicken' && selectedPlan.chickenPacks === 0;
                  const qty = flavorMix[flavor.id];
                  const canIncrement =
                    flavor.category === 'chicken'
                      ? chickenCount < selectedPlan.chickenPacks
                      : vegCount < selectedPlan.vegPacks;

                  return (
                    <div
                      key={flavor.id}
                      className={`bg-white border rounded-xl p-4 flex items-center gap-4 transition-opacity ${
                        isChickenLocked
                          ? 'border-[#E4E0D6] opacity-55'
                          : qty > 0
                            ? 'border-[#1B4327]/50'
                            : 'border-[#E4E0D6]'
                      }`}
                    >
                      <div className="w-20 h-24 shrink-0 bg-[#F4F1EA] rounded-lg p-2 flex items-center justify-center">
                        <ProductImage
                          src={flavor.image}
                          alt={flavor.name}
                          fallbackTitle={flavor.shortName}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1.5">
                        <p className="text-xs text-[#5C615B]">
                          {flavor.categoryLabel} · {flavor.spiceLevel}
                        </p>
                        <p className="font-sans text-sm font-semibold text-[#171A17] truncate">
                          {flavor.name}
                        </p>

                        {isChickenLocked ? (
                          <p className="text-xs text-[#5C615B]">
                            Switch to Mixed Flex to include Chicken
                          </p>
                        ) : (
                          <div className="pt-1 flex items-center gap-3">
                            <button
                              type="button"
                              aria-label={`Remove one ${flavor.name}`}
                              disabled={qty <= 0}
                              onClick={() => adjustFlavor(flavor.id, -1)}
                              className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E4E0D6] text-[#171A17] hover:bg-[#F4F1EA] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-mono text-base font-semibold tabular-nums w-6 text-center text-[#171A17]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              aria-label={`Add one ${flavor.name}`}
                              disabled={!canIncrement}
                              onClick={() => adjustFlavor(flavor.id, 1)}
                              className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[#E4E0D6] text-[#171A17] hover:bg-[#F4F1EA] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Bashundhara R/A Zero-Burn Delivery Slot */}
            <section className="space-y-5 pt-6 border-t border-[#E4E0D6]">
              <div>
                <h2 className="text-2xl font-semibold text-[#171A17]">
                  03. Bashundhara R/A Delivery Slot
                </h2>
                <p className="text-sm text-[#5C615B]">
                  We batch deliveries into two fixed evening windows per week to eliminate courier burn and keep meal pricing low.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-[#5C615B] inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1B4327]" /> Drop-Off Point
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {DELIVERY_LOCATIONS.map((loc) => {
                    const selected = loc.id === locationId;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => setLocationId(loc.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white border-[#1B4327] ring-1 ring-[#1B4327]'
                            : 'bg-white border-[#E4E0D6] hover:border-[#BDB6A6]'
                        }`}
                      >
                        <p className="font-sans text-sm font-semibold text-[#171A17]">
                          {loc.label}
                        </p>
                        <p className="mt-1 text-xs text-[#5C615B] leading-relaxed">
                          {loc.address}
                        </p>
                        <p className="mt-2 text-xs font-medium text-[#1B4327]">
                          {loc.supportsCod ? 'Free pickup · COD eligible' : 'Free batched block drop'}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {locationId === 'bashundhara-block' && (
                  <label className="block pt-1 space-y-1.5">
                    <span className="text-xs font-medium text-[#171A17]">
                      Bashundhara R/A Block, Road &amp; House / Flat
                    </span>
                    <input
                      type="text"
                      value={residentialDetail}
                      onChange={(e) => setResidentialDetail(e.target.value)}
                      placeholder="e.g. Block D, Road 4, House 182, Apt 4B"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                    />
                  </label>
                )}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-[#5C615B] inline-flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5 text-[#1B4327]" /> Fixed Weekly Drop Window
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DROP_WINDOWS.map((win) => {
                    const selected = win.id === dropWindowId;
                    return (
                      <button
                        key={win.id}
                        type="button"
                        onClick={() => setDropWindowId(win.id)}
                        className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-white border-[#1B4327] ring-1 ring-[#1B4327]'
                            : 'bg-white border-[#E4E0D6] hover:border-[#BDB6A6]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-sm font-semibold text-[#171A17]">
                            {win.label}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#1B4327] font-medium">
                            {win.hours}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#5C615B]">{win.cutoff}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Step 4: Bangladesh-Practical Payment & Student Details */}
            <section className="space-y-5 pt-6 border-t border-[#E4E0D6]">
              <div>
                <h2 className="text-2xl font-semibold text-[#171A17]">
                  04. Student Details &amp; Bangladesh Payment
                </h2>
                <p className="text-sm text-[#5C615B]">
                  Built around how Bangladeshi students actually pay—MFS upfront, local SSLCommerz, 24h WhatsApp renewal links, or campus COD.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#171A17]">Student Full Name</span>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Nure Tahsin"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#171A17]">
                    WhatsApp Number (for 24h drop alerts)
                  </span>
                  <input
                    type="tel"
                    required
                    value={whatsappPhone}
                    onChange={(e) => setWhatsappPhone(e.target.value)}
                    placeholder="017XX-XXXXXX"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                  />
                </label>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-[#5C615B] inline-flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-[#1B4327]" /> Payment Method
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PAYMENT_METHODS.map((method) => {
                    const disabledByCod =
                      method.campusOnly && !selectedLocation.supportsCod;
                    const disabledByCadence =
                      method.weeklyOnly && cadence === 'monthly';
                    const isDisabled = disabledByCod || disabledByCadence;
                    const selected = method.id === paymentMethodId;

                    return (
                      <button
                        key={method.id}
                        type="button"
                        disabled={isDisabled}
                        onClick={() => setPaymentMethodId(method.id)}
                        className={`text-left p-4 rounded-xl border transition-colors ${
                          isDisabled
                            ? 'bg-[#FAFAF7] border-[#E4E0D6] opacity-50 cursor-not-allowed'
                            : selected
                              ? 'bg-white border-[#1B4327] ring-1 ring-[#1B4327] cursor-pointer'
                              : 'bg-white border-[#E4E0D6] hover:border-[#BDB6A6] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans text-sm font-semibold text-[#171A17]">
                            {method.label}
                          </span>
                          {selected && <Check className="w-4 h-4 text-[#1B4327] shrink-0" />}
                        </div>
                        <p className="mt-1 text-xs text-[#5C615B] leading-relaxed">
                          {method.shortDesc}
                        </p>
                        <p className="mt-1.5 text-xs font-medium text-[#1B4327]">
                          {disabledByCod
                            ? 'Select IUB or NSU Gate pickup to enable COD'
                            : disabledByCadence
                              ? 'Available for Weekly cadence plans'
                              : method.bestFor}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Payment Method Contextual Info */}
                <div className="bg-[#F4F1EA] border border-[#E4E0D6] rounded-lg p-4 space-y-3">
                  <p className="text-xs font-medium text-[#171A17]">
                    {selectedPayment.merchantNote}
                  </p>
                  {selectedPayment.requiresUpfrontRef && (
                    <label className="block space-y-1">
                      <span className="text-xs text-[#5C615B]">
                        {selectedPayment.label} Transaction ID (optional for prototype pre-order)
                      </span>
                      <input
                        type="text"
                        value={paymentRef}
                        onChange={(e) => setPaymentRef(e.target.value)}
                        placeholder="e.g. BKX92814A (or leave blank to pay on confirmation link)"
                        className="w-full px-3 py-2 text-xs font-mono bg-white border border-[#E4E0D6] rounded-md text-[#171A17] focus:outline-2 focus:outline-[#1B4327]"
                      />
                    </label>
                  )}
                  {paymentMethodId === 'whatsapp-renewal' && (
                    <div className="bg-white border border-[#E4E0D6] rounded-md p-3 text-xs text-[#5C615B] space-y-1">
                      <p className="font-semibold text-[#171A17]">
                        Automated 24h WhatsApp Renewal Preview:
                      </p>
                      <p className="italic">
                        &ldquo;Hi {studentName || 'there'}, your ReServe {selectedPlan.name} drops tomorrow ({selectedWindow.label}). Tap to pay Tk {finalTotal} via bKash/Nagad, or reply SKIP to pause this week.&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Sticky Box Summary & Checkout */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-[#E4E0D6] rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-4 pb-5 border-b border-[#E4E0D6]">
              <div className="w-20 h-16 shrink-0 bg-[#F4F1EA] rounded-lg p-2 flex items-center justify-center">
                <ProductImage
                  src={selectedPlan.image}
                  alt={selectedPlan.name}
                  fallbackTitle={selectedPlan.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs text-[#5C615B]">
                  {selectedPlan.cadenceLabel} · Origin: {selectedPlan.origin}
                </p>
                <h3 className="font-sans text-lg font-semibold text-[#171A17]">
                  {selectedPlan.name}
                </h3>
                <p className="text-xs text-[#1B4327] font-medium">{selectedPlan.perPackNote}</p>
              </div>
            </div>

            {/* Itemized Flavor Mix */}
            <div className="space-y-2 text-sm">
              <p className="text-xs font-medium text-[#5C615B]">Box Contents</p>
              <div className="space-y-1.5">
                {FLAVORS.filter((f) => flavorMix[f.id] > 0).map((f) => (
                  <div key={f.id} className="flex items-center justify-between text-xs">
                    <span className="text-[#171A17]">{f.shortName}</span>
                    <span className="font-mono tabular-nums text-[#5C615B]">
                      ×{flavorMix[f.id]}
                    </span>
                  </div>
                ))}
                {!isMixComplete && (
                  <p className="text-xs font-medium text-[#B57D14] pt-1">
                    Assign remaining packs ({selectedPlan.totalPacks - (vegCount + chickenCount)} left)
                  </p>
                )}
              </div>
            </div>

            {/* Slot Summary */}
            <div className="pt-4 border-t border-[#E4E0D6] space-y-1.5 text-xs text-[#5C615B]">
              <div className="flex justify-between gap-2">
                <span>Drop point</span>
                <span className="text-[#171A17] font-medium text-right">
                  {selectedLocation.label}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Window</span>
                <span className="text-[#171A17] font-medium text-right">
                  {selectedWindow.label}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Delivery fee</span>
                <span className="font-mono text-[#1B4327] font-semibold">Tk 0 (Batched)</span>
              </div>
            </div>

            {/* Return-10 Credit Redemption */}
            {freeVegCredits > 0 && (
              <label className="flex items-start gap-3 p-3.5 bg-[#F4F1EA] border border-[#E4E0D6] rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={applyCredit}
                  onChange={(e) => setApplyCredit(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#1B4327]"
                />
                <span className="text-xs leading-relaxed text-[#171A17]">
                  <span className="font-semibold">Apply 1 Return-10 Free Veg Credit</span>
                  <span className="block text-[#5C615B]">
                    Deducts Tk 65 from this box ({freeVegCredits} available)
                  </span>
                </span>
              </label>
            )}

            {/* Total Calculation */}
            <div className="pt-4 border-t border-[#E4E0D6] space-y-2">
              {selectedPlan.originalPriceBdt && (
                <div className="flex items-center justify-between text-xs text-[#5C615B]">
                  <span>Regular price</span>
                  <span className="font-mono tabular-nums line-through">
                    Tk {selectedPlan.originalPriceBdt.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between text-xs text-[#5C615B]">
                <span>{selectedPlan.originalPriceBdt ? 'Plan sale price' : 'Plan subtotal'}</span>
                <span className="font-mono tabular-nums text-[#171A17] font-medium">
                  Tk {selectedPlan.priceBdt.toLocaleString()}
                </span>
              </div>
              {creditDiscount > 0 && (
                <div className="flex items-center justify-between text-xs text-[#1B4327] font-medium">
                  <span>Return-10 Free Veg Pack</span>
                  <span className="font-mono tabular-nums">-Tk {creditDiscount}</span>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-2 border-t border-[#E4E0D6]">
                <span className="text-sm font-semibold text-[#171A17]">Total Payable</span>
                <span className="font-mono text-2xl font-semibold tabular-nums text-[#171A17]">
                  Tk {finalTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-[#9E2A2B] bg-[#FDF2F2] border border-[#F2C6C6] rounded-md p-3">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#1B4327] hover:bg-[#13311C] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4327]"
            >
              Confirm Box &amp; Schedule Drop
            </button>

            <p className="text-[11px] text-[#5C615B] leading-relaxed text-center">
              Pause or skip any midterm, Eid, or semester break in one click from My Plans.
            </p>
          </aside>
        </form>
      )}
    </div>
  );
};

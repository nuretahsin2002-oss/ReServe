import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  DeliveryLocationId,
  DropWindowId,
  FlavorId,
  PaymentMethodId,
  PlanId,
  PLANS,
} from '../data/catalog';

export interface StudentProfile {
  name: string;
  studentId: string;
  campus: 'IUB' | 'NSU' | 'Bashundhara R/A';
  whatsapp: string;
  email: string;
}

export type SubscriptionStatus = 'active' | 'skipped-next' | 'paused';

export interface ActiveSubscription {
  id: string;
  planId: PlanId;
  planName: string;
  cadence: 'weekly' | 'monthly';
  monthlyDispatchMode?: 'single-drop' | 'four-weekly-drops';
  flavorMix: Record<FlavorId, number>;
  locationId: DeliveryLocationId;
  residentialDetail?: string;
  dropWindowId: DropWindowId;
  paymentMethodId: PaymentMethodId;
  paymentRef?: string;
  basePriceBdt: number;
  creditAppliedBdt: number;
  finalPriceBdt: number;
  status: SubscriptionStatus;
  pauseReason?: string;
  resumeDate?: string;
  nextDropLabel: string;
  createdAt: string;
  whatsappPhone: string;
  studentName: string;
}

export interface RecycleReturnEntry {
  id: string;
  binCode: string;
  binName: string;
  pouchesCount: number;
  timestamp: string;
  unlockedReward: boolean;
}

export interface ReliefQuoteRecord {
  id: string;
  organizationName: string;
  organizationType: string;
  registrationId: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  sacksCount: number;
  totalMeals: number;
  exVatUnitPriceBdt: number;
  exVatTotalBdt: number;
  prepositionHub: string;
  targetSchedule: string;
  sfdComplianceRequested: boolean;
  notes: string;
  createdAt: string;
}

export interface ImpactMetrics {
  mealsDelivered: number;
  winterVegRescuedKg: number;
  pouchesRecycled: number;
}

interface PersistedState {
  student: StudentProfile | null;
  stamps: number;
  totalPouchesReturnedByUser: number;
  freeVegCredits: number;
  returnHistory: RecycleReturnEntry[];
  subscriptions: ActiveSubscription[];
  reliefQuotes: ReliefQuoteRecord[];
  impact: ImpactMetrics;
}

const STORAGE_KEY = 'reserve_bd_app_state_v1';

const DEFAULT_STATE: PersistedState = {
  student: {
    name: 'Tanvir Ahmed',
    studentId: 'IUB-2321048',
    campus: 'IUB',
    whatsapp: '01712-849201',
    email: 'tanvir.ahmed@iub.edu.bd',
  },
  stamps: 8,
  totalPouchesReturnedByUser: 18,
  freeVegCredits: 1,
  returnHistory: [
    {
      id: 'RET-8041',
      binCode: 'IUB-BIN-01',
      binName: 'IUB Main Gate Drop-Off',
      pouchesCount: 4,
      timestamp: '2026-12-18 17:42',
      unlockedReward: false,
    },
    {
      id: 'RET-7982',
      binCode: 'NSU-BIN-02',
      binName: 'NSU Plaza Recycling Point',
      pouchesCount: 4,
      timestamp: '2026-12-11 16:15',
      unlockedReward: false,
    },
    {
      id: 'RET-7910',
      binCode: 'IUB-BIN-01',
      binName: 'IUB Main Gate Drop-Off',
      pouchesCount: 10,
      timestamp: '2026-11-29 18:05',
      unlockedReward: true,
    },
  ],
  subscriptions: [
    {
      id: 'SUB-2026-1042',
      planId: 'weekly-flex',
      planName: 'Weekly Flex Box',
      cadence: 'weekly',
      flavorMix: { achari: 1, naga: 1, gheeJeera: 1, murgi: 1 },
      locationId: 'iub-gate',
      dropWindowId: 'sun-eve',
      paymentMethodId: 'whatsapp-renewal',
      basePriceBdt: 355,
      creditAppliedBdt: 0,
      finalPriceBdt: 355,
      status: 'active',
      nextDropLabel: 'Sunday, Dec 27 · 5:30 PM – 8:00 PM',
      createdAt: '2026-12-10',
      whatsappPhone: '01712-849201',
      studentName: 'Tanvir Ahmed',
    },
  ],
  reliefQuotes: [],
  impact: {
    mealsDelivered: 4820,
    winterVegRescuedKg: 1145,
    pouchesRecycled: 1640,
  },
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      impact: {
        ...DEFAULT_STATE.impact,
        ...(parsed.impact || {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface StoreContextValue extends PersistedState {
  loginStudent: (profile: StudentProfile) => void;
  logoutStudent: () => void;
  createSubscription: (input: {
    planId: PlanId;
    monthlyDispatchMode?: 'single-drop' | 'four-weekly-drops';
    flavorMix: Record<FlavorId, number>;
    locationId: DeliveryLocationId;
    residentialDetail?: string;
    dropWindowId: DropWindowId;
    paymentMethodId: PaymentMethodId;
    paymentRef?: string;
    applyFreeVegCredit: boolean;
    studentName: string;
    whatsappPhone: string;
  }) => ActiveSubscription;
  skipNextWeek: (subId: string) => void;
  pauseSubscription: (subId: string, reason: string, resumeDate: string) => void;
  resumeSubscription: (subId: string) => void;
  logPouchReturn: (binCode: string, binName: string, count: number) => {
    rewardsUnlockedNow: number;
    newStamps: number;
  };
  submitReliefQuote: (
    quote: Omit<ReliefQuoteRecord, 'id' | 'createdAt'>
  ) => ReliefQuoteRecord;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const loginStudent = useCallback((profile: StudentProfile) => {
    setState((prev) => ({
      ...prev,
      student: profile,
    }));
  }, []);

  const logoutStudent = useCallback(() => {
    setState((prev) => ({
      ...prev,
      student: null,
    }));
  }, []);

  const createSubscription = useCallback(
    (input: {
      planId: PlanId;
      monthlyDispatchMode?: 'single-drop' | 'four-weekly-drops';
      flavorMix: Record<FlavorId, number>;
      locationId: DeliveryLocationId;
      residentialDetail?: string;
      dropWindowId: DropWindowId;
      paymentMethodId: PaymentMethodId;
      paymentRef?: string;
      applyFreeVegCredit: boolean;
      studentName: string;
      whatsappPhone: string;
    }): ActiveSubscription => {
      const plan = PLANS.find((p) => p.id === input.planId) ?? PLANS[0];
      const canUseCredit = input.applyFreeVegCredit && state.freeVegCredits > 0;
      const creditAppliedBdt = canUseCredit ? 65 : 0;
      const finalPriceBdt = Math.max(0, plan.priceBdt - creditAppliedBdt);

      const nextDropLabel =
        input.dropWindowId === 'sun-eve'
          ? 'Sunday, Dec 27 · 5:30 PM – 8:00 PM'
          : 'Wednesday, Dec 30 · 5:30 PM – 8:00 PM';

      const newSub: ActiveSubscription = {
        id: `SUB-2026-${Math.floor(1100 + Math.random() * 8800)}`,
        planId: plan.id,
        planName: plan.name,
        cadence: plan.cadence,
        monthlyDispatchMode: plan.cadence === 'monthly' ? input.monthlyDispatchMode : undefined,
        flavorMix: { ...input.flavorMix },
        locationId: input.locationId,
        residentialDetail: input.residentialDetail,
        dropWindowId: input.dropWindowId,
        paymentMethodId: input.paymentMethodId,
        paymentRef: input.paymentRef,
        basePriceBdt: plan.priceBdt,
        creditAppliedBdt,
        finalPriceBdt,
        status: 'active',
        nextDropLabel,
        createdAt: new Date().toISOString().slice(0, 10),
        whatsappPhone: input.whatsappPhone,
        studentName: input.studentName,
      };

      const rescuedVegDelta = Number((plan.totalPacks * 0.24).toFixed(1));

      setState((prev) => ({
        ...prev,
        freeVegCredits: canUseCredit ? Math.max(0, prev.freeVegCredits - 1) : prev.freeVegCredits,
        subscriptions: [newSub, ...prev.subscriptions],
        impact: {
          ...prev.impact,
          mealsDelivered: prev.impact.mealsDelivered + plan.totalPacks,
          winterVegRescuedKg: Math.round(prev.impact.winterVegRescuedKg + rescuedVegDelta),
        },
      }));

      return newSub;
    },
    [state.freeVegCredits]
  );

  const skipNextWeek = useCallback((subId: string) => {
    setState((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((sub) =>
        sub.id === subId
          ? {
              ...sub,
              status: 'skipped-next',
              pauseReason: 'Skipped next drop (1-click skip)',
              nextDropLabel:
                sub.dropWindowId === 'sun-eve'
                  ? 'Sunday, Jan 3 · 5:30 PM – 8:00 PM (1 week skipped)'
                  : 'Wednesday, Jan 6 · 5:30 PM – 8:00 PM (1 week skipped)',
            }
          : sub
      ),
    }));
  }, []);

  const pauseSubscription = useCallback((subId: string, reason: string, resumeDate: string) => {
    setState((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((sub) =>
        sub.id === subId
          ? {
              ...sub,
              status: 'paused',
              pauseReason: reason,
              resumeDate,
              nextDropLabel: `Paused until ${resumeDate}`,
            }
          : sub
      ),
    }));
  }, []);

  const resumeSubscription = useCallback((subId: string) => {
    setState((prev) => ({
      ...prev,
      subscriptions: prev.subscriptions.map((sub) =>
        sub.id === subId
          ? {
              ...sub,
              status: 'active',
              pauseReason: undefined,
              resumeDate: undefined,
              nextDropLabel:
                sub.dropWindowId === 'sun-eve'
                  ? 'Sunday, Dec 27 · 5:30 PM – 8:00 PM'
                  : 'Wednesday, Dec 30 · 5:30 PM – 8:00 PM',
            }
          : sub
      ),
    }));
  }, []);

  const logPouchReturn = useCallback((binCode: string, binName: string, count: number) => {
    let rewardsUnlockedNow = 0;
    let newStamps = 0;

    setState((prev) => {
      const combined = prev.stamps + count;
      rewardsUnlockedNow = Math.floor(combined / 10);
      newStamps = combined % 10;

      const now = new Date();
      const timestamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;

      const entry: RecycleReturnEntry = {
        id: `RET-${Math.floor(8100 + Math.random() * 1800)}`,
        binCode,
        binName,
        pouchesCount: count,
        timestamp,
        unlockedReward: rewardsUnlockedNow > 0,
      };

      return {
        ...prev,
        stamps: newStamps,
        totalPouchesReturnedByUser: prev.totalPouchesReturnedByUser + count,
        freeVegCredits: prev.freeVegCredits + rewardsUnlockedNow,
        returnHistory: [entry, ...prev.returnHistory],
        impact: {
          ...prev.impact,
          pouchesRecycled: prev.impact.pouchesRecycled + count,
        },
      };
    });

    return { rewardsUnlockedNow, newStamps };
  }, []);

  const submitReliefQuote = useCallback(
    (quote: Omit<ReliefQuoteRecord, 'id' | 'createdAt'>): ReliefQuoteRecord => {
      const record: ReliefQuoteRecord = {
        ...quote,
        id: `RSR-CSR-2026-${Math.floor(200 + Math.random() * 799)}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      setState((prev) => ({
        ...prev,
        reliefQuotes: [record, ...prev.reliefQuotes],
      }));

      return record;
    },
    []
  );

  return (
    <StoreContext.Provider
      value={{
        ...state,
        loginStudent,
        logoutStudent,
        createSubscription,
        skipNextWeek,
        pauseSubscription,
        resumeSubscription,
        logPouchReturn,
        submitReliefQuote,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}

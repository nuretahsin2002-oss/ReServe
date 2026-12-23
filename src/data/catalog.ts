export const ASSETS = {
  logo: '/assets/aistudio/1798027941201_c2aa2c20.png',
  campusBox: '/assets/aistudio/1798032378074_edd1e2c6.png',
  shelterPack: '/assets/aistudio/1798032368503_9bcac210.png',
  flavors: {
    achari: '/assets/aistudio/1798032466769_e8f3c766.png',
    naga: '/assets/aistudio/1798032451090_0d6afa50.png',
    gheeJeera: '/assets/aistudio/1798032441111_d4625d2c.png',
    murgi: '/assets/aistudio/1798032424056_6ea64abc.png',
  },
} as const;

export type FlavorId = 'achari' | 'naga' | 'gheeJeera' | 'murgi';

export interface Flavor {
  id: FlavorId;
  name: string;
  shortName: string;
  category: 'veg' | 'chicken';
  categoryLabel: string;
  spiceLevel: string;
  netWeight: string;
  unitPriceBdt: number;
  image: string;
  tagline: string;
  tastingNotes: string;
  rescuedVeg: string;
  proteinGrams: number;
  calories: number;
}

export const FLAVORS: Flavor[] = [
  {
    id: 'achari',
    name: 'Dhakaia Achari Bhuna',
    shortName: 'Dhakaia Achari',
    category: 'veg',
    categoryLabel: 'Veg',
    spiceLevel: 'Tangy Medium',
    netWeight: '110g',
    unitPriceBdt: 65,
    image: ASSETS.flavors.achari,
    tagline: 'Panch phoron, green mango pickle oil, and slow-roasted moong dal.',
    tastingNotes: 'Bright mustard-oil tang balanced with roasted kalijeera rice and sweet winter cauliflower.',
    rescuedVeg: 'Bogura winter cauliflower, carrot & country bean',
    proteinGrams: 12,
    calories: 410,
  },
  {
    id: 'naga',
    name: 'Sylheti Naga-Shorisha Jhal',
    shortName: 'Sylheti Naga-Shorisha',
    category: 'veg',
    categoryLabel: 'Spicy Veg',
    spiceLevel: 'Fiery Jhal',
    netWeight: '110g',
    unitPriceBdt: 65,
    image: ASSETS.flavors.naga,
    tagline: 'Aromatic Sylheti naga chili heat tempered with cold-pressed mustard.',
    tastingNotes: 'Clean floral chili burn that warms late-night study sessions without synthetic spice extract.',
    rescuedVeg: 'Rangpur winter potato, spinach & green pea',
    proteinGrams: 12,
    calories: 405,
  },
  {
    id: 'gheeJeera',
    name: 'Shahi Ghee-Jeera Bhuna',
    shortName: 'Shahi Ghee-Jeera',
    category: 'veg',
    categoryLabel: 'Mild Veg',
    spiceLevel: 'Gentle Comfort',
    netWeight: '110g',
    unitPriceBdt: 65,
    image: ASSETS.flavors.gheeJeera,
    tagline: 'Clarified Baghabari ghee notes, toasted cumin, green cardamom, and bay leaf.',
    tastingNotes: 'Velvety home-style bhuna khichuri built for gentle stomachs, early mornings, and rainy days.',
    rescuedVeg: 'Munshiganj winter potato, sweet pumpkin & tomato',
    proteinGrams: 11,
    calories: 425,
  },
  {
    id: 'murgi',
    name: 'Purano Dhaka Murgi Bhuna',
    shortName: 'Purano Dhaka Murgi',
    category: 'chicken',
    categoryLabel: 'Spiced Chicken',
    spiceLevel: 'Rich Savory',
    netWeight: '115g',
    unitPriceBdt: 110,
    image: ASSETS.flavors.murgi,
    tagline: 'Freeze-dried halal spiced chicken shreds with cinnamon, star anise, and cardamom.',
    tastingNotes: 'Old Dhaka celebratory aroma with hearty protein for long lab days and post-gym dinners.',
    rescuedVeg: 'Dehydrated winter carrot, onion crisp & lentil',
    proteinGrams: 21,
    calories: 465,
  },
];

export type PlanId = 'weekly-veg' | 'weekly-flex' | 'monthly-veg' | 'monthly-flex';
export type Cadence = 'weekly' | 'monthly';
export type DietMode = 'veg' | 'flex';

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  cadence: Cadence;
  cadenceLabel: string;
  dietMode: DietMode;
  contentsLabel: string;
  vegPacks: number;
  chickenPacks: number;
  totalPacks: number;
  boxesCount: number;
  priceBdt: number;
  perPackNote: string;
  marginNote: string;
  savingsPercent?: number;
}

export const PLANS: SubscriptionPlan[] = [
  {
    id: 'weekly-veg',
    name: 'Weekly Veg Box',
    cadence: 'weekly',
    cadenceLabel: 'Every week',
    dietMode: 'veg',
    contentsLabel: '4 Veg packs (mix of 3 flavors)',
    vegPacks: 4,
    chickenPacks: 0,
    totalPacks: 4,
    boxesCount: 1,
    priceBdt: 260,
    perPackNote: 'Tk 65 / pack',
    marginNote: 'Standard Tk 65/pack · 23.5% net CM after Return-10',
  },
  {
    id: 'weekly-flex',
    name: 'Weekly Flex Box',
    cadence: 'weekly',
    cadenceLabel: 'Every week',
    dietMode: 'flex',
    contentsLabel: '3 Veg + 1 Chicken pack',
    vegPacks: 3,
    chickenPacks: 1,
    totalPacks: 4,
    boxesCount: 1,
    priceBdt: 355,
    perPackNote: 'Tk 65 Veg + Tk 110 Chicken + box',
    marginNote: 'Standard Tk 65 Veg + Tk 110 Chicken + box',
  },
  {
    id: 'monthly-veg',
    name: 'Monthly Veg Pack',
    cadence: 'monthly',
    cadenceLabel: '1×/month or 4 weekly drops',
    dietMode: 'veg',
    contentsLabel: '16 Veg packs (4 flat-pack boxes)',
    vegPacks: 16,
    chickenPacks: 0,
    totalPacks: 16,
    boxesCount: 4,
    priceBdt: 990,
    perPackNote: '~Tk 61.90 / pack',
    marginNote: '~5% subscriber discount (~Tk 61.90/pack)',
    savingsPercent: 5,
  },
  {
    id: 'monthly-flex',
    name: 'Monthly Flex Pack',
    cadence: 'monthly',
    cadenceLabel: '1×/month or 4 weekly drops',
    dietMode: 'flex',
    contentsLabel: '12 Veg + 4 Chicken packs',
    vegPacks: 12,
    chickenPacks: 4,
    totalPacks: 16,
    boxesCount: 4,
    priceBdt: 1350,
    perPackNote: '12 Veg + 4 Chicken · ~5% off',
    marginNote: '~5% subscriber discount · Locks in 30-day cash upfront',
    savingsPercent: 5,
  },
];

export type DeliveryLocationId = 'iub-gate' | 'nsu-gate' | 'bashundhara-block';

export interface DeliveryLocation {
  id: DeliveryLocationId;
  label: string;
  address: string;
  supportsCod: boolean;
  deliveryFeeBdt: number;
}

export const DELIVERY_LOCATIONS: DeliveryLocation[] = [
  {
    id: 'iub-gate',
    label: 'IUB Gate Pickup',
    address: 'Plot 16, Aftabuddin Ahmed Rd — ReServe Campus Desk',
    supportsCod: true,
    deliveryFeeBdt: 0,
  },
  {
    id: 'nsu-gate',
    label: 'NSU Gate Pickup',
    address: 'NSU Gate 1 / Central Plaza Drop Point',
    supportsCod: true,
    deliveryFeeBdt: 0,
  },
  {
    id: 'bashundhara-block',
    label: 'Bashundhara Residential Block',
    address: 'Blocks A–I Batched Doorstep Drop',
    supportsCod: false,
    deliveryFeeBdt: 0,
  },
];

export type DropWindowId = 'sun-eve' | 'wed-eve';

export interface DropWindow {
  id: DropWindowId;
  label: string;
  hours: string;
  cutoff: string;
}

export const DROP_WINDOWS: DropWindow[] = [
  {
    id: 'sun-eve',
    label: 'Sunday Evening Drop',
    hours: '5:30 PM – 8:00 PM',
    cutoff: 'WhatsApp renewal link sent Saturday 5:30 PM',
  },
  {
    id: 'wed-eve',
    label: 'Wednesday Evening Drop',
    hours: '5:30 PM – 8:00 PM',
    cutoff: 'WhatsApp renewal link sent Tuesday 5:30 PM',
  },
];

export type PaymentMethodId = 'bkash' | 'nagad' | 'sslcommerz' | 'whatsapp-renewal' | 'campus-cod';

export interface PaymentMethod {
  id: PaymentMethodId;
  label: string;
  shortDesc: string;
  bestFor: string;
  merchantNote: string;
  requiresUpfrontRef: boolean;
  campusOnly?: boolean;
  weeklyOnly?: boolean;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'bkash',
    label: 'bKash Upfront',
    shortDesc: 'Instant MFS checkout for weekly or 30-day monthly plans.',
    bestFor: 'Recommended for Monthly plans',
    merchantNote: 'Merchant No: 01711-004820 (ReServe Foods Ltd.)',
    requiresUpfrontRef: true,
  },
  {
    id: 'nagad',
    label: 'Nagad Upfront',
    shortDesc: 'Zero-fee Nagad wallet transfer with instant order confirmation.',
    bestFor: 'Monthly & Weekly prepaid',
    merchantNote: 'Merchant No: 01819-004820 (ReServe Foods Ltd.)',
    requiresUpfrontRef: true,
  },
  {
    id: 'sslcommerz',
    label: 'SSLCommerz Gateway',
    shortDesc: 'Local NexusPay, Citytouch, Visa/Mastercard debit & net banking.',
    bestFor: 'Local BD debit cards',
    merchantNote: 'Redirects to SSLCommerz sandbox confirmation on submit',
    requiresUpfrontRef: false,
  },
  {
    id: 'whatsapp-renewal',
    label: 'WhatsApp 24h Renewal Link',
    shortDesc: 'Pay per weekly drop via automated bKash/Nagad link sent 24h prior.',
    bestFor: 'Weekly flexibility without auto-debit',
    merchantNote: 'No card required — tap once on WhatsApp before your drop window',
    requiresUpfrontRef: false,
    weeklyOnly: true,
  },
  {
    id: 'campus-cod',
    label: 'Campus Cash-on-Delivery',
    shortDesc: 'Pay cash in hand at the IUB Gate or NSU Gate pickup booth.',
    bestFor: 'IUB & NSU pickup only',
    merchantNote: 'Available exclusively for IUB Gate & NSU Gate slots',
    requiresUpfrontRef: false,
    campusOnly: true,
  },
];

export interface CampusBin {
  code: string;
  name: string;
  campus: string;
  hours: string;
  qrPayload: string;
}

export const CAMPUS_BINS: CampusBin[] = [
  {
    code: 'IUB-BIN-01',
    name: 'IUB Main Gate Drop-Off',
    campus: 'Independent University, Bangladesh',
    hours: 'Sun–Thu, 9:00 AM – 8:00 PM',
    qrPayload: 'RESERVE://RETURN10/IUB-BIN-01',
  },
  {
    code: 'NSU-BIN-02',
    name: 'NSU Plaza Recycling Point',
    campus: 'North South University',
    hours: 'Sun–Thu, 9:00 AM – 8:00 PM',
    qrPayload: 'RESERVE://RETURN10/NSU-BIN-02',
  },
  {
    code: 'BSR-BIN-03',
    name: 'Bashundhara Block D Hub',
    campus: 'Road 4, Block D, Bashundhara R/A',
    hours: 'Daily, 10:00 AM – 9:00 PM',
    qrPayload: 'RESERVE://RETURN10/BSR-BIN-03',
  },
];

export interface ReliefTier {
  minSacks: number;
  maxSacks: number | null;
  label: string;
  exVatPricePerSackBdt: number;
  leadTime: string;
}

export const RELIEF_TIERS: ReliefTier[] = [
  {
    minSacks: 20,
    maxSacks: 99,
    label: 'Rapid Pilot Batch (20–99 sacks)',
    exVatPricePerSackBdt: 1950,
    leadTime: '48 hours ex-Dhaka depot',
  },
  {
    minSacks: 100,
    maxSacks: 499,
    label: 'District Pre-Positioning (100–499 sacks)',
    exVatPricePerSackBdt: 1790,
    leadTime: '4–5 business days',
  },
  {
    minSacks: 500,
    maxSacks: null,
    label: 'National NGO / Bank CSR Reserve (500+ sacks)',
    exVatPricePerSackBdt: 1650,
    leadTime: '7–10 business days (staggered regional dispatch)',
  },
];

export const RELIEF_HUBS = [
  'Sylhet & Sunamganj Haor Belt',
  'Kurigram & Gaibandha Char Lands',
  'Satkhira & Khulna Coastal Belt',
  'Chattogram & Cox\'s Bazar Cyclone Corridor',
  'Dhaka Central Buffer Warehouse (Savar / Gazipur)',
] as const;

export function getDefaultFlavorMix(plan: SubscriptionPlan): Record<FlavorId, number> {
  if (plan.id === 'weekly-veg') {
    return { achari: 2, naga: 1, gheeJeera: 1, murgi: 0 };
  }
  if (plan.id === 'weekly-flex') {
    return { achari: 1, naga: 1, gheeJeera: 1, murgi: 1 };
  }
  if (plan.id === 'monthly-veg') {
    return { achari: 6, naga: 5, gheeJeera: 5, murgi: 0 };
  }
  return { achari: 4, naga: 4, gheeJeera: 4, murgi: 4 };
}

export function getReliefUnitPrice(sacks: number): ReliefTier {
  if (sacks >= 500) return RELIEF_TIERS[2];
  if (sacks >= 100) return RELIEF_TIERS[1];
  return RELIEF_TIERS[0];
}

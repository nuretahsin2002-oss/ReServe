import { AppRoute } from '../lib/router';

const assetUrl = (file: string) => `${import.meta.env.BASE_URL}assets/images/${file}`;

export const WHATSAPP_CATALOG_URL = 'https://wa.me/c/8801622664739';

export const ASSETS = {
  logo: assetUrl('logo-mark.webp'),
  shelterPack: assetUrl('shelter-pack.webp'),
  boxes: {
    weeklyVeg: assetUrl('box-weekly-veg.webp'),
    weeklyFlex: assetUrl('box-weekly-flex.webp'),
    monthlyVeg: assetUrl('box-monthly-veg.webp'),
    monthlyFlex: assetUrl('box-monthly-flex.webp'),
    monthlyHostelHeavy: assetUrl('box-monthly-hostel-heavy.webp'),
  },
  flavors: {
    achari: assetUrl('flavor-achari.webp'),
    naga: assetUrl('flavor-naga.webp'),
    gheeJeera: assetUrl('flavor-ghee-jeera.webp'),
    murgi: assetUrl('flavor-murgi.webp'),
  },
} as const;

export type FlavorId = 'achari' | 'naga' | 'gheeJeera' | 'murgi';

export interface Flavor {
  id: FlavorId;
  name: string;
  catalogTitle: string;
  shortName: string;
  category: 'veg' | 'chicken';
  categoryLabel: string;
  spiceLevel: string;
  netWeight: string;
  unitPriceBdt: number;
  origin: 'Bangladesh';
  image: string;
  tagline: string;
  description: string;
  rescuedVeg: string;
  proteinGrams: number;
  calories: number;
}

export const FLAVORS: Flavor[] = [
  {
    id: 'murgi',
    name: 'Purano Dhaka Murgi Bhuna',
    catalogTitle: 'ReServe Purano Dhaka Murgi Bhuna (Instant Chicken Khichuri, 115g)',
    shortName: 'Purano Dhaka Murgi',
    category: 'chicken',
    categoryLabel: 'Chicken',
    spiceLevel: 'Rich Savory',
    netWeight: '115g',
    unitPriceBdt: 110,
    origin: 'Bangladesh',
    image: ASSETS.flavors.murgi,
    tagline: '18–20g spiced shredded chicken, aged rice, moong dal, and oil-phase spice paste.',
    description:
      '5-minute instant dehydrated bhuna khichuri with 18 to 20g spiced shredded chicken, pre-gelatinized aged rice, roasted moong dal, rescued Bangladeshi winter vegetables, and a sealed oil-phase spice paste sachet. Just pour boiling kettle water and cover for 5 minutes to get a hot ~330g meal with no fridge needed. Return 10 empty dry pouches at IUB or NSU campus bins for 1 free Veg pack.',
    rescuedVeg: 'Dehydrated winter carrot, onion crisp & lentil',
    proteinGrams: 20,
    calories: 465,
  },
  {
    id: 'achari',
    name: 'Dhakaia Achari Bhuna',
    catalogTitle: 'ReServe Dhakaia Achari Bhuna (Instant Veg Khichuri, 110g)',
    shortName: 'Dhakaia Achari',
    category: 'veg',
    categoryLabel: 'Veg',
    spiceLevel: 'Tangy Medium',
    netWeight: '110g',
    unitPriceBdt: 65,
    origin: 'Bangladesh',
    image: ASSETS.flavors.achari,
    tagline: 'Tangy Dhakaia mango-achar spice paste, roasted moong dal, and rescued winter veg.',
    description:
      'Tangy Dhakaia mango-achar style instant bhuna khichuri made with pre-gelatinized aged rice, roasted moong dal, rescued winter vegetables, vitamins, and a sealed oil-phase spice paste sachet. Ready in 5 minutes with boiling kettle water (~330g hot meal, zero refrigeration needed). Return 10 empty dry pouches at IUB or NSU campus bins for 1 free Veg pack.',
    rescuedVeg: 'Bogura winter cauliflower, carrot & country bean',
    proteinGrams: 12,
    calories: 410,
  },
  {
    id: 'naga',
    name: 'Sylheti Naga-Shorisha Jhal',
    catalogTitle: 'ReServe Sylheti Naga-Shorisha Jhal (Spicy Veg Khichuri, 110g)',
    shortName: 'Naga-Shorisha Jhal',
    category: 'veg',
    categoryLabel: 'Spicy Veg',
    spiceLevel: 'Fiery Jhal',
    netWeight: '110g',
    unitPriceBdt: 65,
    origin: 'Bangladesh',
    image: ASSETS.flavors.naga,
    tagline: 'Fiery Sylheti naga chili and mustard-oil instant bhuna khichuri ready in 5 minutes.',
    description:
      'Fiery Sylheti naga chili and mustard-oil instant bhuna khichuri made with pre-gelatinized aged rice, roasted moong dal, rescued winter vegetables, vitamins, and a sealed oil-phase spice paste sachet. Ready in 5 minutes with boiling kettle water (~330g hot meal, zero refrigeration needed). Return 10 empty dry pouches at IUB or NSU campus bins for 1 free Veg pack.',
    rescuedVeg: 'Rangpur winter potato, spinach & green pea',
    proteinGrams: 12,
    calories: 405,
  },
  {
    id: 'gheeJeera',
    name: 'Shahi Ghee-Jeera Bhuna',
    catalogTitle: 'ReServe Shahi Ghee-Jeera Bhuna (Mild Veg Khichuri, 110g)',
    shortName: 'Shahi Ghee-Jeera',
    category: 'veg',
    categoryLabel: 'Mild Veg',
    spiceLevel: 'Gentle Comfort',
    netWeight: '110g',
    unitPriceBdt: 65,
    origin: 'Bangladesh',
    image: ASSETS.flavors.gheeJeera,
    tagline: 'Mild, aromatic roasted cumin and ghee-style instant bhuna khichuri.',
    description:
      'Mild, aromatic roasted cumin and ghee-style instant bhuna khichuri made with pre-gelatinized aged rice, roasted moong dal, rescued winter vegetables, vitamins, and a sealed oil-phase spice paste sachet. Ready in 5 minutes with boiling kettle water (~330g hot meal, zero refrigeration needed). Return 10 empty dry pouches at IUB or NSU campus bins for 1 free Veg pack.',
    rescuedVeg: 'Munshiganj winter potato, sweet pumpkin & tomato',
    proteinGrams: 11,
    calories: 425,
  },
];

export type PlanId =
  | 'weekly-veg'
  | 'weekly-flex'
  | 'monthly-veg'
  | 'monthly-flex'
  | 'monthly-hostel-heavy';
export type Cadence = 'weekly' | 'monthly';
export type DietMode = 'veg' | 'flex' | 'hostel-heavy';

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  catalogTitle: string;
  cadence: Cadence;
  cadenceLabel: string;
  dietMode: DietMode;
  contentsLabel: string;
  vegPacks: number;
  chickenPacks: number;
  totalPacks: number;
  boxesCount: number;
  originalPriceBdt?: number;
  priceBdt: number;
  perPackNote: string;
  marginNote: string;
  description: string;
  origin: 'Bangladesh';
  image: string;
  savingsPercent?: number;
  popular?: boolean;
}

export const PLANS: SubscriptionPlan[] = [
  {
    id: 'weekly-veg',
    name: 'Weekly Veg Tasting Box',
    catalogTitle: 'ReServe Weekly Veg Tasting Box (4 Veg Packs)',
    cadence: 'weekly',
    cadenceLabel: '1 weekly drop',
    dietMode: 'veg',
    contentsLabel: '4 Veg packs (mix of 3 Veg flavors)',
    vegPacks: 4,
    chickenPacks: 0,
    totalPacks: 4,
    boxesCount: 1,
    priceBdt: 260,
    perPackNote: 'Tk 65 / meal',
    marginNote: 'Recycled kraft box · 4 Return-10 credits',
    description:
      'Flat-pack recycled kraft box containing 4 Vegetarian ReServe bhuna khichuri packs (mix of Dhakaia Achari, Sylheti Naga-Shorisha, and Shahi Ghee-Jeera). Includes batched campus drop-off at IUB Gate 1, NSU Plaza, or Bashundhara hostels. Each dry pouch counts toward Return-10 (10 empty pouches = 1 free Veg pack).',
    origin: 'Bangladesh',
    image: ASSETS.boxes.weeklyVeg,
  },
  {
    id: 'weekly-flex',
    name: 'Weekly Mixed Flex Box',
    catalogTitle: 'ReServe Weekly Mixed Flex Box (3 Veg + 1 Chicken)',
    cadence: 'weekly',
    cadenceLabel: '1 weekly drop',
    dietMode: 'flex',
    contentsLabel: '3 Veg + 1 Chicken pack',
    vegPacks: 3,
    chickenPacks: 1,
    totalPacks: 4,
    boxesCount: 1,
    priceBdt: 355,
    perPackNote: 'Try all 4 flavors · Tk 88.75 / meal',
    marginNote: 'Recycled kraft box · 4 Return-10 credits',
    description:
      'Flat-pack recycled kraft box containing 3 Vegetarian packs and 1 Purano Dhaka Murgi Bhuna (Chicken) pack so you can try all 4 ReServe flavors in one week. Includes batched campus drop-off at IUB Gate 1, NSU Plaza, or Bashundhara hostels. Each dry pouch counts toward Return-10 (10 empty pouches = 1 free Veg pack).',
    origin: 'Bangladesh',
    image: ASSETS.boxes.weeklyFlex,
  },
  {
    id: 'monthly-veg',
    name: 'Monthly Veg Plan',
    catalogTitle: 'ReServe Monthly Veg Plan (16 Veg Packs · 4 Weekly Drops)',
    cadence: 'monthly',
    cadenceLabel: '4 weekly drops',
    dietMode: 'veg',
    contentsLabel: '16 Veg packs (4 packs / week)',
    vegPacks: 16,
    chickenPacks: 0,
    totalPacks: 16,
    boxesCount: 4,
    originalPriceBdt: 1040,
    priceBdt: 980,
    perPackNote: 'Tk 61.25 / meal',
    marginNote: 'Save Tk 60 · 16 Return-10 credits',
    description:
      '4 weeks of campus meals (16 Vegetarian packs total, 4 packs delivered every week) for just Tk 61.25 per meal. Free batched weekly delivery to IUB, NSU, and Bashundhara R/A hostels. Custom flavor split across all 3 Veg flavors, pause any week 24 hours ahead via WhatsApp, and earn 16 Return-10 recycling credits.',
    origin: 'Bangladesh',
    image: ASSETS.boxes.monthlyVeg,
    savingsPercent: 6,
  },
  {
    id: 'monthly-flex',
    name: 'Monthly Mixed Flex Plan',
    catalogTitle: 'ReServe Monthly Mixed Flex Plan (12 Veg + 4 Chicken · 4 Weekly Drops)',
    cadence: 'monthly',
    cadenceLabel: '4 weekly drops',
    dietMode: 'flex',
    contentsLabel: '12 Veg + 4 Chicken (3V + 1C / week)',
    vegPacks: 12,
    chickenPacks: 4,
    totalPacks: 16,
    boxesCount: 4,
    originalPriceBdt: 1220,
    priceBdt: 1150,
    perPackNote: 'Tk 71.88 / meal',
    marginNote: 'Most popular · Save Tk 70 · 16 Return-10 credits',
    description:
      'Our most popular 4-week campus plan: 16 packs total (3 Veg + 1 Chicken delivered every week) at Tk 71.88 per meal. Free batched weekly delivery to IUB, NSU, and Bashundhara R/A hostels. Customize your Veg flavors, pause any week 24 hours ahead via WhatsApp, and earn 16 Return-10 recycling credits.',
    origin: 'Bangladesh',
    image: ASSETS.boxes.monthlyFlex,
    savingsPercent: 6,
    popular: true,
  },
  {
    id: 'monthly-hostel-heavy',
    name: 'Monthly Hostel Heavy Plan',
    catalogTitle: 'ReServe Monthly Hostel Heavy Plan (15 Veg + 5 Chicken · 4 Weekly Drops)',
    cadence: 'monthly',
    cadenceLabel: '4 weekly drops',
    dietMode: 'hostel-heavy',
    contentsLabel: '15 Veg + 5 Chicken (5 packs / week)',
    vegPacks: 15,
    chickenPacks: 5,
    totalPacks: 20,
    boxesCount: 4,
    originalPriceBdt: 1525,
    priceBdt: 1480,
    perPackNote: 'Tk 74 / meal',
    marginNote: '20 packs · Return all = 2 free Veg packs',
    description:
      'Built for late-night hostel study weeks: 20 packs total (5 packs delivered every week for 4 weeks, 15 Veg + 5 Chicken) at Tk 74 per meal. Free batched weekly delivery to IUB, NSU, and Bashundhara R/A hostels. Returning all 20 empty dry pouches unlocks 2 free Veg packs.',
    origin: 'Bangladesh',
    image: ASSETS.boxes.monthlyHostelHeavy,
    savingsPercent: 3,
  },
];

export type ProductCategory = 'single' | 'weekly-box' | 'monthly-plan' | 'relief';

export interface CatalogProduct {
  id: string;
  order: number;
  category: ProductCategory;
  categoryLabel: string;
  name: string;
  shortName: string;
  meta: string;
  priceBdt: number;
  salePriceBdt?: number;
  priceCaption: string;
  origin: 'Bangladesh';
  shortSummary: string;
  description: string;
  image: string;
  ctaLabel: string;
  targetRoute: AppRoute;
  planId?: PlanId;
  flavorId?: FlavorId;
  featured?: boolean;
}

export const SHELTER_PACK_DESCRIPTION =
  'Institutional Day 3+ flood-shelter ration packed in a food-grade Bangladeshi VOT jute sack with a thin recyclable LDPE liner and external Halotab (NaDCC) water-purification tablets. Cooks 50 to 55 hot fortified khichuri meals in 10 to 12 minutes on one stove (60% to 75% less fuel, 3.5 to 5.5 kg rescued winter vegetables per sack). Volume pricing from Tk 1,650 to Tk 1,800 EX-VAT; eligible for scheduled bank CSR under Bangladesh Bank SFD Circular 01 (Section 6.5.1). Message us for bulk NGO quotes.';

export const PRODUCTS: CatalogProduct[] = [
  {
    id: 'murgi-bhuna-115g',
    order: 1,
    category: 'single',
    categoryLabel: 'Individual Pack',
    name: FLAVORS[0].catalogTitle,
    shortName: 'Purano Dhaka Murgi',
    meta: 'Chicken · 115g · ~330g meal',
    priceBdt: 110,
    priceCaption: '18–20g spiced shredded chicken',
    origin: 'Bangladesh',
    shortSummary:
      '5-minute instant bhuna khichuri with 18–20g spiced shredded chicken and sealed spice paste sachet.',
    description: FLAVORS[0].description,
    image: ASSETS.flavors.murgi,
    ctaLabel: 'Build Flex Box',
    targetRoute: '/subscribe',
    planId: 'weekly-flex',
    flavorId: 'murgi',
  },
  {
    id: 'achari-bhuna-110g',
    order: 2,
    category: 'single',
    categoryLabel: 'Individual Pack',
    name: FLAVORS[1].catalogTitle,
    shortName: 'Dhakaia Achari',
    meta: 'Veg · 110g · ~330g meal',
    priceBdt: 65,
    priceCaption: 'Tangy mango-achar · Return-10 eligible',
    origin: 'Bangladesh',
    shortSummary:
      'Tangy Dhakaia mango-achar instant veg bhuna khichuri with rescued winter vegetables.',
    description: FLAVORS[1].description,
    image: ASSETS.flavors.achari,
    ctaLabel: 'Add to Box',
    targetRoute: '/subscribe',
    planId: 'weekly-veg',
    flavorId: 'achari',
  },
  {
    id: 'naga-shorisha-110g',
    order: 3,
    category: 'single',
    categoryLabel: 'Individual Pack',
    name: FLAVORS[2].catalogTitle,
    shortName: 'Naga-Shorisha Jhal',
    meta: 'Spicy Veg · 110g · ~330g meal',
    priceBdt: 65,
    priceCaption: 'Sylheti naga & mustard · Return-10 eligible',
    origin: 'Bangladesh',
    shortSummary:
      'Fiery Sylheti naga chili and mustard-oil instant veg bhuna khichuri ready in 5 minutes.',
    description: FLAVORS[2].description,
    image: ASSETS.flavors.naga,
    ctaLabel: 'Add to Box',
    targetRoute: '/subscribe',
    planId: 'weekly-veg',
    flavorId: 'naga',
  },
  {
    id: 'ghee-jeera-110g',
    order: 4,
    category: 'single',
    categoryLabel: 'Individual Pack',
    name: FLAVORS[3].catalogTitle,
    shortName: 'Shahi Ghee-Jeera',
    meta: 'Mild Veg · 110g · ~330g meal',
    priceBdt: 65,
    priceCaption: 'Roasted cumin & ghee-style · Return-10',
    origin: 'Bangladesh',
    shortSummary:
      'Mild, aromatic roasted cumin and ghee-style instant veg bhuna khichuri.',
    description: FLAVORS[3].description,
    image: ASSETS.flavors.gheeJeera,
    ctaLabel: 'Add to Box',
    targetRoute: '/subscribe',
    planId: 'weekly-veg',
    flavorId: 'gheeJeera',
  },
  {
    id: 'weekly-veg-box',
    order: 5,
    category: 'weekly-box',
    categoryLabel: 'Weekly Box',
    name: PLANS[0].catalogTitle,
    shortName: 'Weekly Veg Box',
    meta: '4 Veg Packs · 1 Drop',
    priceBdt: 260,
    priceCaption: 'Tk 65 / meal · Recycled kraft box',
    origin: 'Bangladesh',
    shortSummary:
      'Flat-pack kraft box with 4 Vegetarian packs and batched IUB, NSU, or Bashundhara delivery.',
    description: PLANS[0].description,
    image: ASSETS.boxes.weeklyVeg,
    ctaLabel: 'Select Box',
    targetRoute: '/subscribe',
    planId: 'weekly-veg',
  },
  {
    id: 'weekly-flex-box',
    order: 6,
    category: 'weekly-box',
    categoryLabel: 'Weekly Box',
    name: PLANS[1].catalogTitle,
    shortName: 'Weekly Mixed Flex',
    meta: '3 Veg + 1 Chicken · 1 Drop',
    priceBdt: 355,
    priceCaption: 'All 4 ReServe flavors in one box',
    origin: 'Bangladesh',
    shortSummary:
      'Flat-pack kraft box containing 3 Veg packs and 1 Murgi Bhuna pack for a full tasting week.',
    description: PLANS[1].description,
    image: ASSETS.boxes.weeklyFlex,
    ctaLabel: 'Select Box',
    targetRoute: '/subscribe',
    planId: 'weekly-flex',
  },
  {
    id: 'monthly-veg-plan',
    order: 7,
    category: 'monthly-plan',
    categoryLabel: 'Monthly Plan',
    name: PLANS[2].catalogTitle,
    shortName: 'Monthly Veg Plan',
    meta: '16 Veg Packs · 4 Weekly Drops',
    priceBdt: 1040,
    salePriceBdt: 980,
    priceCaption: 'Tk 61.25 / meal · Free weekly drop',
    origin: 'Bangladesh',
    shortSummary:
      '4 weeks of Veg campus meals (4 packs/week) with custom flavor split and WhatsApp pause.',
    description: PLANS[2].description,
    image: ASSETS.boxes.monthlyVeg,
    ctaLabel: 'Subscribe Monthly',
    targetRoute: '/subscribe',
    planId: 'monthly-veg',
  },
  {
    id: 'monthly-flex-plan',
    order: 8,
    category: 'monthly-plan',
    categoryLabel: 'Monthly Plan',
    name: PLANS[3].catalogTitle,
    shortName: 'Monthly Mixed Flex',
    meta: '12 Veg + 4 Chicken · 4 Weekly Drops',
    priceBdt: 1220,
    salePriceBdt: 1150,
    priceCaption: 'Most popular · Tk 71.88 / meal',
    origin: 'Bangladesh',
    shortSummary:
      'Our most popular 4-week plan: 3 Veg + 1 Chicken delivered every week with 16 Return-10 credits.',
    description: PLANS[3].description,
    image: ASSETS.boxes.monthlyFlex,
    ctaLabel: 'Subscribe Monthly',
    targetRoute: '/subscribe',
    planId: 'monthly-flex',
    featured: true,
  },
  {
    id: 'monthly-hostel-heavy',
    order: 9,
    category: 'monthly-plan',
    categoryLabel: 'Monthly Plan',
    name: PLANS[4].catalogTitle,
    shortName: 'Hostel Heavy Plan',
    meta: '15 Veg + 5 Chicken · 4 Weekly Drops',
    priceBdt: 1525,
    salePriceBdt: 1480,
    priceCaption: 'Tk 74 / meal · 20 packs total',
    origin: 'Bangladesh',
    shortSummary:
      'Built for late-night hostel weeks: 5 packs weekly for 4 weeks. Return all 20 for 2 free Veg packs.',
    description: PLANS[4].description,
    image: ASSETS.boxes.monthlyHostelHeavy,
    ctaLabel: 'Subscribe Monthly',
    targetRoute: '/subscribe',
    planId: 'monthly-hostel-heavy',
  },
  {
    id: 'shelter-pack-5kg',
    order: 10,
    category: 'relief',
    categoryLabel: 'NGO & CSR Relief',
    name: 'ReServe 5 kg One-Chula Shelter Pack (50 to 55 Relief Meals)',
    shortName: '5 kg Shelter Pack',
    meta: '5 kg VOT Jute Sack · 50–55 Meals',
    priceBdt: 1800,
    priceCaption: 'Tk 1,650–1,800 EX-VAT volume tiers',
    origin: 'Bangladesh',
    shortSummary:
      'Day 3+ flood-shelter ration in Bangladeshi VOT jute sack with Halotab tablets. SFD Circular 01 eligible.',
    description: SHELTER_PACK_DESCRIPTION,
    image: ASSETS.shelterPack,
    ctaLabel: 'Request CSR Quote',
    targetRoute: '/relief',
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
    label: 'IUB Gate 1 Pickup',
    address: 'Plot 16, Aftabuddin Ahmed Rd — ReServe Campus Desk',
    supportsCod: true,
    deliveryFeeBdt: 0,
  },
  {
    id: 'nsu-gate',
    label: 'NSU Plaza Pickup',
    address: 'NSU Gate 1 / Central Plaza Drop Point',
    supportsCod: true,
    deliveryFeeBdt: 0,
  },
  {
    id: 'bashundhara-block',
    label: 'Bashundhara R/A Hostels',
    address: 'Blocks A–I Batched Hostel / Doorstep Drop',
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
    shortDesc: 'Instant MFS checkout for weekly or 4-week monthly plans.',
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
    shortDesc: 'Pay cash in hand at the IUB Gate 1 or NSU Plaza pickup booth.',
    bestFor: 'IUB & NSU pickup only',
    merchantNote: 'Available exclusively for IUB Gate 1 & NSU Plaza slots',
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
    exVatPricePerSackBdt: 1800,
    leadTime: '48 hours ex-Dhaka depot',
  },
  {
    minSacks: 100,
    maxSacks: 499,
    label: 'District Pre-Positioning (100–499 sacks)',
    exVatPricePerSackBdt: 1720,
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
  "Chattogram & Cox's Bazar Cyclone Corridor",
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
  if (plan.id === 'monthly-hostel-heavy') {
    return { achari: 5, naga: 5, gheeJeera: 5, murgi: 5 };
  }
  return { achari: 4, naga: 4, gheeJeera: 4, murgi: 4 };
}

export function getReliefUnitPrice(sacks: number): ReliefTier {
  if (sacks >= 500) return RELIEF_TIERS[2];
  if (sacks >= 100) return RELIEF_TIERS[1];
  return RELIEF_TIERS[0];
}

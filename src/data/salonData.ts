export type ServiceCategoryId =
  | 'haircuts'
  | 'colour'
  | 'bridal'
  | 'grooming'
  | 'kids';

export interface CraftCallout {
  number: string;
  title: string;
  description: string;
  metric: string;
}

export interface ShowcaseStop {
  id: string;
  label: string;
  progress: number;
  headlineLead: string;
  headlineAccent: string;
  detail: string;
}

export interface SalonService {
  id: string;
  category: ServiceCategoryId;
  name: string;
  shortLabel: string;
  durationMins: number;
  priceInr: number;
  includes: string;
  popular?: boolean;
  previewFrame: string;
  previewPosition: string;
}

export interface StylistProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  initials: string;
}

export interface StudioStandard {
  number: string;
  title: string;
  detail: string;
}

export interface ClientReview {
  id: string;
  guest: string;
  visitType: string;
  quote: string;
  rating: string;
}

export interface GalleryMoment {
  id: string;
  title: string;
  caption: string;
  frameSrc: string;
  objectPosition: string;
  arched?: boolean;
  gridSpan: string;
  aspectClass: string;
}

export const TOTAL_FRAMES = 166;

export const CRAFT_CALLOUTS: CraftCallout[] = [
  {
    number: '01',
    title: 'Architectural Haircraft',
    description:
      'Tailored dry-and-wet cuts sculpted to bone structure, natural texture, and effortless everyday movement.',
    metric: '45–60 min consultation & cut',
  },
  {
    number: '02',
    title: 'Bridal & Occasion Atelier',
    description:
      'Editorial saree draping, radiant skin preparation, and floral hair artistry in calm privacy.',
    metric: 'Dedicated pre-bridal trial',
  },
  {
    number: '03',
    title: 'Botanical Scalp Rituals',
    description:
      'Warm rosemary oil infusions, micro-mist hydration, and restorative massage at our reclined wash lounge.',
    metric: 'Plant-derived formulations',
  },
];

/* 6 Emotional Customer-Facing Storytelling Beats synchronized with 0 -> 1 progress */
export const SHOWCASE_STOPS: ShowcaseStop[] = [
  {
    id: 'beat-exterior',
    label: 'Exterior',
    progress: 0.0,
    headlineLead: 'Good hair.',
    headlineAccent: 'Good mood. More you.',
    detail:
      'A sunlit family hair, bridal & botanical scalp studio on Mira Road — crafted with warmth and unhurried scissor precision.',
  },
  {
    id: 'beat-approach',
    label: 'Escape',
    progress: 0.18,
    headlineLead: 'Your little escape',
    headlineAccent: 'from the everyday.',
    detail:
      'Step off the busy lane toward warm apothecary windows, botanical cleansers, and calm afternoon light.',
  },
  {
    id: 'beat-entrance',
    label: 'Threshold',
    progress: 0.36,
    headlineLead: 'Leave the outside',
    headlineAccent: 'world behind.',
    detail:
      'Cross our arched glass doorway into gentle cedarwood scent, soft acoustics, and personal hospitality.',
  },
  {
    id: 'beat-interior',
    label: 'Confidence',
    progress: 0.56,
    headlineLead: 'A chair reserved',
    headlineAccent: 'for your confidence.',
    detail:
      'Unhurried consultations, attentive listening, and spacious styling bays welcoming every generation.',
  },
  {
    id: 'beat-stations',
    label: 'Your Time',
    progress: 0.74,
    headlineLead: 'A little time,',
    headlineAccent: 'entirely yours.',
    detail:
      'True-tone sconces and scalloped mirrors made for luminous colour, bridal calm, and effortless cuts.',
  },
  {
    id: 'beat-settled',
    label: 'Ready',
    progress: 0.9,
    headlineLead: 'Ready for your',
    headlineAccent: 'good hair day?',
    detail:
      'Pick a signature treatment and guest count below to reserve your visit in seconds.',
  },
];

export const SERVICE_CATEGORIES: Array<{
  id: ServiceCategoryId;
  label: string;
}> = [
  { id: 'haircuts', label: 'Haircuts & Styling' },
  { id: 'colour', label: 'Colour & Texture' },
  { id: 'bridal', label: 'Bridal & Occasion' },
  { id: 'grooming', label: 'Grooming & Spa' },
  { id: 'kids', label: 'Kids & Family' },
];

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'signature-cut',
    category: 'haircuts',
    name: "Women's Signature Cut & Blowout",
    shortLabel: 'Signature Cut',
    durationMins: 55,
    priceInr: 1200,
    includes: 'Clarifying wash, tailored precision cut, and round-brush blowout',
    popular: true,
    previewFrame: '/frames_webp/frame_166.webp',
    previewPosition: '72% 48%',
  },
  {
    id: 'editorial-blowdry',
    category: 'haircuts',
    name: 'Silk Press / Editorial Blow-Dry',
    shortLabel: 'Blow-Dry',
    durationMins: 40,
    priceInr: 850,
    includes: 'Heat-protectant serum mist, volume set, and frizz-control finish',
    previewFrame: '/frames_webp/frame_150.webp',
    previewPosition: '68% 52%',
  },
  {
    id: 'restyling-layers',
    category: 'haircuts',
    name: 'Transformative Restyle & Layers',
    shortLabel: 'Restyle Cut',
    durationMins: 70,
    priceInr: 1600,
    includes: 'Face-framing consultation, textured layering, and nourishing mask',
    previewFrame: '/frames_webp/frame_135.webp',
    previewPosition: '60% 56%',
  },
  {
    id: 'balayage-craft',
    category: 'colour',
    name: 'Hand-Painted Balayage & Gloss',
    shortLabel: 'Balayage',
    durationMins: 150,
    priceInr: 5200,
    includes: 'Custom tonal blend, bond-builder protection, and shine gloss',
    popular: true,
    previewFrame: '/frames_webp/frame_166.webp',
    previewPosition: '70% 42%',
  },
  {
    id: 'global-ammonia-free',
    category: 'colour',
    name: 'Global Ammonia-Free Colour',
    shortLabel: 'Global Colour',
    durationMins: 90,
    priceInr: 3200,
    includes: 'Root-to-tip luminous coverage with post-colour sealing ritual',
    previewFrame: '/frames_webp/frame_150.webp',
    previewPosition: '74% 46%',
  },
  {
    id: 'keratin-smoothing',
    category: 'colour',
    name: 'Botanical Keratin Smoothing',
    shortLabel: 'Keratin Smooth',
    durationMins: 135,
    priceInr: 4800,
    includes: 'Formaldehyde-free frizz discipline lasting up to 16 weeks',
    previewFrame: '/frames_webp/frame_115.webp',
    previewPosition: '64% 58%',
  },
  {
    id: 'bridal-signature',
    category: 'bridal',
    name: 'Complete Bridal Suite Package',
    shortLabel: 'Bridal Suite',
    durationMins: 150,
    priceInr: 14500,
    includes: 'HD airbrush or soft-matte finish, floral hair styling, and saree draping',
    popular: true,
    previewFrame: '/frames_webp/frame_040.webp',
    previewPosition: '62% 48%',
  },
  {
    id: 'sangeet-glam',
    category: 'bridal',
    name: 'Sangeet & Reception Styling',
    shortLabel: 'Occasion Glam',
    durationMins: 90,
    priceInr: 5500,
    includes: 'Luminous skin prep, soft waves or sculpted bun, and lash placement',
    previewFrame: '/frames_webp/frame_166.webp',
    previewPosition: '66% 44%',
  },
  {
    id: 'family-party-look',
    category: 'bridal',
    name: 'Family & Bridesmaid Party Look',
    shortLabel: 'Party Styling',
    durationMins: 65,
    priceInr: 3200,
    includes: 'Tailored occasion makeup, blowout or pin-up, and dupatta setting',
    previewFrame: '/frames_webp/frame_105.webp',
    previewPosition: '56% 52%',
  },
  {
    id: 'mens-grooming',
    category: 'grooming',
    name: "Gentleman's Cut & Hot-Towel Beard",
    shortLabel: 'Cut & Beard',
    durationMins: 45,
    priceInr: 950,
    includes: 'Precision clipper-over-comb cut, beard sculpt, and cedarwood balm',
    popular: true,
    previewFrame: '/frames_webp/frame_135.webp',
    previewPosition: '58% 60%',
  },
  {
    id: 'botanical-head-spa',
    category: 'grooming',
    name: 'Botanical Head Spa & Steam Ritual',
    shortLabel: 'Head Spa',
    durationMins: 60,
    priceInr: 1850,
    includes: 'Warm rosemary oil infusion, micro-mist steam, and neck-shoulder release',
    previewFrame: '/frames_webp/frame_166.webp',
    previewPosition: '82% 58%',
  },
  {
    id: 'detox-scalp-facial',
    category: 'grooming',
    name: 'Clarifying Scalp Detox & Mask',
    shortLabel: 'Scalp Detox',
    durationMins: 50,
    priceInr: 1500,
    includes: 'Exfoliating clay cleanse, follicle massage, and hydrating conditioner',
    previewFrame: '/frames_webp/frame_040.webp',
    previewPosition: '60% 68%',
  },
  {
    id: 'kids-first-cut',
    category: 'kids',
    name: 'Junior Stylist Cut (Under 12)',
    shortLabel: 'Kids Cut',
    durationMins: 30,
    priceInr: 500,
    includes: 'Patient, gentle trim with tear-free mist and quick dry finish',
    popular: true,
    previewFrame: '/frames_webp/frame_105.webp',
    previewPosition: '56% 58%',
  },
  {
    id: 'family-weekend-duo',
    category: 'kids',
    name: 'Parent & Child Weekend Duo',
    shortLabel: 'Family Duo',
    durationMins: 75,
    priceInr: 1550,
    includes: 'Two side-by-side chairs with signature cuts and warm herbal tea',
    previewFrame: '/frames_webp/frame_115.webp',
    previewPosition: '60% 62%',
  },
  {
    id: 'teen-express-style',
    category: 'kids',
    name: 'Teen Cut & Texture Reset',
    shortLabel: 'Teen Cut',
    durationMins: 40,
    priceInr: 750,
    includes: 'Wash, low-maintenance shape, and daily styling tips',
    previewFrame: '/frames_webp/frame_150.webp',
    previewPosition: '62% 56%',
  },
];

export const FEATURED_BOOKING_SERVICES: SalonService[] = [
  SALON_SERVICES[0],
  SALON_SERVICES[6],
  SALON_SERVICES[9],
  SALON_SERVICES[10],
];

export const STYLIST_TEAM: StylistProfile[] = [
  {
    id: 'lead-director',
    name: 'Lalit & Meera (Studio Founders)',
    role: 'Creative Hair & Salon Directors',
    experience: '14+ yrs experience',
    specialty: 'Precision restyles, dimensional balayage, and family consultations',
    initials: 'LM',
  },
  {
    id: 'bridal-lead',
    name: 'Ananya Deshmukh',
    role: 'Senior Bridal & Draping Artist',
    experience: '9+ yrs experience',
    specialty: 'Soft-matte bridal finishes, floral buns, and traditional saree draping',
    initials: 'AD',
  },
  {
    id: 'grooming-lead',
    name: 'Rohan Sawant',
    role: 'Master Barber & Scalp Therapist',
    experience: '8+ yrs experience',
    specialty: 'Scissor-over-comb tapers, hot-towel shaves, and rosemary head spas',
    initials: 'RS',
  },
];

export const STUDIO_STANDARDS: StudioStandard[] = [
  {
    number: '01',
    title: 'Hospital-Grade Tool Sanitization',
    detail:
      'Every comb, shear, and clipper passes UV-C sterilization and fresh linen prep between guests.',
  },
  {
    number: '02',
    title: 'True-Tone Studio Lighting',
    detail:
      'High-CRI warm sconces ensure hair colour and bridal tones match natural daylight accurately.',
  },
  {
    number: '03',
    title: 'Built for Every Generation',
    detail:
      'Calm acoustic pacing suited equally for toddlers’ first trims, parents’ weekend resets, and brides.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    guest: 'Sneha & Kabir Patil',
    visitType: 'Family Weekend Visit',
    quote:
      'Finally a neighborhood salon where both my husband’s fade and my layered blowout feel unhurried. The chairs are spotless and the rosemary head spa is unforgettable.',
    rating: '5.0',
  },
  {
    id: 'rev-2',
    guest: 'Pooja Kulkarni',
    visitType: 'Bridal Suite & Saree Draping',
    quote:
      'Ananya nailed the exact subtle glow I asked for without caking anything on. Having the private morning slot felt calm and personal from start to finish.',
    rating: '5.0',
  },
  {
    id: 'rev-3',
    guest: 'Vikram Mehta',
    visitType: "Gentleman's Cut & Scalp Detox",
    quote:
      'Zero pushy upselling, exact appointment timing, and genuine scissor craft. Walking in feels more like visiting a design studio than a noisy parlor.',
    rating: '4.9',
  },
];

export const GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'gal-storefront',
    title: 'The Charcoal & Brass Facade',
    caption: 'Hand-lettered LM Studio signage and arched botanical window shelves.',
    frameSrc: '/frames_webp/frame_001.webp',
    objectPosition: '76% 48%',
    gridSpan: 'lg:col-span-7',
    aspectClass: 'aspect-[16/11]',
  },
  {
    id: 'gal-threshold',
    title: 'Through the Arched Glass',
    caption: 'Stepping inside into sunlit teak ceilings and calm acoustics.',
    frameSrc: '/frames_webp/frame_105.webp',
    objectPosition: '54% 55%',
    arched: true,
    gridSpan: 'lg:col-span-5',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gal-chairs',
    title: 'Quilted Styling Bays',
    caption: 'Generous cream chairs spaced comfortably for solo resets or family visits.',
    frameSrc: '/frames_webp/frame_135.webp',
    objectPosition: '58% 62%',
    gridSpan: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-mirrors',
    title: 'Scalloped Mirrors & Sconces',
    caption: 'True-tone lighting and oak stations crafted for colour and bridal work.',
    frameSrc: '/frames_webp/frame_166.webp',
    objectPosition: '74% 48%',
    gridSpan: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
];

export const STUDIO_INFO = {
  brand: 'LM Studio',
  subtitle: 'Family Salon',
  devanagari: 'एल एम स्टुडिओ',
  address: 'Shop 14, Ground Floor, Near Varmal Plaza, Mira Road East, Mumbai 401107',
  hours: 'Tue – Sun · 10:00 AM – 8:30 PM',
  closedNote: 'Closed Mondays for studio care & team training',
  phone: '+91 96505 80390',
  whatsappNumber: '919650580390',
  email: 'appointments@lmstudio.salon',
  mapsUrl: 'https://maps.google.com/?q=LM+Studio+Family+Salon+Mira+Road+Mumbai',
};

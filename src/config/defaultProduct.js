export const THEME_PRESETS = {
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian Void',
    bgPrimary: '#040508',
    bgSecondary: '#0a0d14',
    bgElevated: '#101520',
    surfaceGlass: 'rgba(12, 16, 26, 0.72)',
    textPrimary: '#f5f7fb',
    textMuted: '#9aa4b8',
    borderSubtle: 'rgba(255, 255, 255, 0.10)',
    studioFloor: '#05070c'
  },
  carbon: {
    id: 'carbon',
    label: 'Midnight Carbon',
    bgPrimary: '#08090c',
    bgSecondary: '#11131a',
    bgElevated: '#181b24',
    surfaceGlass: 'rgba(18, 21, 30, 0.74)',
    textPrimary: '#f8f9fc',
    textMuted: '#a2a8b8',
    borderSubtle: 'rgba(255, 255, 255, 0.11)',
    studioFloor: '#090b10'
  },
  sapphire: {
    id: 'sapphire',
    label: 'Deep Sapphire',
    bgPrimary: '#030712',
    bgSecondary: '#081024',
    bgElevated: '#0f1b38',
    surfaceGlass: 'rgba(10, 18, 40, 0.72)',
    textPrimary: '#f2f6ff',
    textMuted: '#98aacd',
    borderSubtle: 'rgba(140, 180, 255, 0.14)',
    studioFloor: '#040918'
  },
  plum: {
    id: 'plum',
    label: 'Nocturne Plum',
    bgPrimary: '#07040d',
    bgSecondary: '#10091c',
    bgElevated: '#19102b',
    surfaceGlass: 'rgba(18, 10, 32, 0.74)',
    textPrimary: '#f8f4ff',
    textMuted: '#ac9ec4',
    borderSubtle: 'rgba(200, 160, 255, 0.14)',
    studioFloor: '#080510'
  }
};

export const ACCENT_PRESETS = [
  { id: 'cyan-violet', label: 'Cyan / Violet', primary: '#00e5ff', secondary: '#8b5cf6' },
  { id: 'electric-blue', label: 'Electric Blue', primary: '#38bdf8', secondary: '#6366f1' },
  { id: 'emerald-pulse', label: 'Emerald Pulse', primary: '#10b981', secondary: '#06b6d4' },
  { id: 'champagne-gold', label: 'Luxury Gold', primary: '#f59e0b', secondary: '#ec4899' },
  { id: 'crimson-nova', label: 'Crimson Nova', primary: '#f43f5e', secondary: '#8b5cf6' }
];

export const DEFAULT_PRODUCT_CONFIG = {
  brandName: 'MIXIO',
  productName: 'MIXIO Wireless Earbuds',
  tagline: 'COMMERCIAL HYPERMOTION EDITION',
  mainHeadline: 'ENGINEERED FOR PURE SONIC DEPTH',
  productDescription:
    'Demo showcase powered by a single transparent product photograph. Customize brand identity, copy, pricing, and purchase channels instantly inside the Client Studio.',
  imagePath: 'assets/mixio-wireless-earbuds.png',
  imageFileName: 'MIXIO Wireless Earbuds Showcase.png',
  accentColor: '#00e5ff',
  secondaryAccentColor: '#8b5cf6',
  themeId: 'obsidian',
  currencySymbol: 'Rp',
  productPrice: '[Editable Price]',
  originalPrice: '[Editable Original Price]',
  promotionText: '[Editable Promo — e.g. Launch Offer / Free Shipping]',
  benefits: [
    {
      title: 'Ergonomic Stem Silhouette',
      description: 'Client benefit placeholder — describe comfort, acoustic seal, or daily wear ergonomics.'
    },
    {
      title: 'Dual-Finish Charging Case',
      description: 'Client benefit placeholder — highlight pocketable case design, finishes, and LED status indicator.'
    },
    {
      title: 'Signature Visual Presence',
      description: 'Client benefit placeholder — emphasize tactile build quality and modern minimalist aesthetics.'
    },
    {
      title: 'Ready For Instant Checkout',
      description: 'Client benefit placeholder — outline warranty, bundle perks, or fast delivery guarantees.'
    }
  ],
  specifications: [
    { label: 'Brand', value: 'MIXIO (Editable)' },
    { label: 'Product Category', value: 'True Wireless Earbuds (Editable)' },
    { label: 'Visible Case Finishes', value: 'Matte/Gloss Black & Pearl White (From Asset)' },
    { label: 'Audio Driver', value: '[Editable Client Spec]' },
    { label: 'Wireless Connectivity', value: '[Editable Client Spec]' },
    { label: 'Battery Endurance', value: '[Editable Client Spec]' },
    { label: 'Charging Interface', value: '[Editable Client Spec]' },
    { label: 'Package Contents', value: '[Editable Client Spec]' }
  ],
  faqs: [
    {
      question: 'How do I customize this landing page for a new client product?',
      answer:
        'Open the Client Studio panel from the top navigation bar, upload a transparent PNG product image, edit brand details, pricing, and marketplace URLs, then export a build-ready ZIP package.'
    },
    {
      question: 'Does the 5-scene WebGL animation require multiple photos or a 3D CAD file?',
      answer:
        'No. The HyperMotion Engine generates a 2.5D depth-relief mesh, highlight mask, particle system, and GLSL shader choreography from a single transparent product image.'
    },
    {
      question: 'What happens when a marketplace or WhatsApp link is left blank?',
      answer:
        'Any empty purchase URL is automatically hidden across the hero, final conversion section, and sticky mobile bar so visitors never encounter dead links.'
    }
  ],
  whatsappNumber: '',
  whatsappMessage: 'Halo, saya tertarik memesan {productName} ({brandName}). Apakah stok masih tersedia?',
  shopeeUrl: '',
  tokopediaUrl: '',
  tiktokShopUrl: '',
  otherPurchaseUrl: '',
  otherPurchaseLabel: 'Official Store'
};

export function cloneDefaultConfig() {
  return JSON.parse(JSON.stringify(DEFAULT_PRODUCT_CONFIG));
}

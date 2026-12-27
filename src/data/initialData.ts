import type { Category, Product, BuyingGuideArticle, AdminAnalytics } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'desk-productivity',
    name: 'Desk & Productivity',
    tagline: 'Practical tools to streamline your workspace and reduce physical strain.',
    iconName: 'Layout',
  },
  {
    id: 'charging-power',
    name: 'Charging & Power',
    tagline: 'Reliable GaN bricks, modular cables, and compact battery backups.',
    iconName: 'Zap',
  },
  {
    id: 'smart-home',
    name: 'Smart Home',
    tagline: 'Simple automation that saves time without requiring complicated hubs.',
    iconName: 'Home',
  },
  {
    id: 'audio-accessories',
    name: 'Audio Accessories',
    tagline: 'Clear voice microphones, comfortable buds, and clean desktop audio.',
    iconName: 'Headphones',
  },
  {
    id: 'travel-tech',
    name: 'Travel Tech',
    tagline: 'Lightweight gear that packs down small and withstands frequent transit.',
    iconName: 'Compass',
  },
  {
    id: 'everyday-essentials',
    name: 'Everyday Essentials',
    tagline: 'Pocket-sized problem solvers, cable management, and daily utility.',
    iconName: 'Package',
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'pg-113',
    name: "VR VALLEY Women's Viscose Blend Printed Short Kurti (Burgundy)",
    tagline: 'Straight fit casual ethnic top with square neck and full sleeves.',
    category: 'everyday-essentials',
    samplePrice: 0,
    currency: '₹',
    imageUrl: 'https://m.media-amazon.com/images/I/611Rew0fVQL._SY879_.jpg',
    description: "VR VALLEY Women's Viscose Blend Printed Short Kurti in Burgundy.",
    whoItSuits: 'Office, college, and casual everyday wear.',
    tradeOffs: '',
    compatibility: [],
    portability: 'Backpack-ready',
    easeOfUse: 'Plug-and-play',
    valueAssessment: '',
    specs: [
      { label: 'Amazon ASIN', value: 'B0H9T4HFGZ' },
    ],
    buyUrl: 'https://link.amazon/B06BJxu6Y',
    retailer: 'Amazon',
    affiliateUrl: 'https://link.amazon/B06BJxu6Y',
    affiliateLabel: 'Buy on Amazon',
    isDemo: false,
    featured: true,
  },
];

export const INITIAL_GUIDES: BuyingGuideArticle[] = [];

export const INITIAL_ANALYTICS: AdminAnalytics = {
  totalVisitors: 0,
  guideReaders: 0,
  outboundClicks: 0,
  specsInspected: 0,
  comparisonRuns: 0,
};

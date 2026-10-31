export type CategoryId = 
  | 'desk-productivity'
  | 'charging-power'
  | 'smart-home'
  | 'audio-accessories'
  | 'travel-tech'
  | 'everyday-essentials';

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  iconName: string;
  itemCount?: number;
}

export type PortabilityLevel = 'Pocket-friendly' | 'Backpack-ready' | 'Desk-bound';
export type EaseOfUseLevel = 'Plug-and-play' | 'Simple setup (< 5 min)' | 'Minor configuration needed';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: CategoryId;
  samplePrice: number;
  currency: string;
  imageUrl: string;
  description: string;
  whoItSuits: string;
  tradeOffs: string;
  compatibility: string[];
  portability: PortabilityLevel;
  easeOfUse: EaseOfUseLevel;
  valueAssessment: string;
  specs: ProductSpec[];
  buyUrl: string;
  retailer: string;
  affiliateUrl?: string;
  affiliateLabel?: string;
  isDemo?: boolean;
  featured?: boolean;
  viewsCount?: number;
  clicksCount?: number;
}

export interface BuyingGuideArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  content: string[];
  recommendedGadgetIds: string[];
}

export interface AdminAnalytics {
  totalVisitors: number;
  guideReaders: number;
  outboundClicks: number;
  specsInspected: number;
  comparisonRuns: number;
}

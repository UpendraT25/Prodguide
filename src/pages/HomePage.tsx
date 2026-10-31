import React, { useState } from 'react';
import type { Product, Category, BuyingGuideArticle } from '../types';
import { Hero } from '../components/Hero';
import { CategoryPills } from '../components/CategoryPills';
import { ProductCard } from '../components/ProductCard';
import { BuyingGuideSection } from '../components/BuyingGuideSection';
import { AboutSection } from '../components/AboutSection';
import { 
  Filter, 
  Search, 
  X, 
  Sliders
} from 'lucide-react';

interface HomePageProps {
  products: Product[];
  categories: Category[];
  guides: BuyingGuideArticle[];
  comparedProductIds: string[];
  onToggleCompare: (product: Product) => void;
  onOpenComparison: () => void;
  onConfigureAffiliate: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectProductForModal?: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  categories,
  guides,
  comparedProductIds,
  onToggleCompare,
  onOpenComparison,
  onConfigureAffiliate,
  searchQuery,
  onSearchChange,
  onSelectProductForModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [selectedPortability, setSelectedPortability] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  // Popular shortcut search keywords
  const popularKeywords = ['Laptop Stand', '65W GaN', 'Monitor Light', 'Smart Plug', 'Travel Adapter', 'Cable Clip'];

  // Multi-term search & filtering logic
  const filteredProducts = products.filter((p) => {
    // 1. Category filter
    if (selectedCategory !== 'all' && p.category !== selectedCategory) {
      return false;
    }

    // 2. Multi-word search filter
    if (searchQuery.trim()) {
      const terms = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const matchesAllTerms = terms.every((term) => {
        const inName = p.name.toLowerCase().includes(term);
        const inTagline = p.tagline.toLowerCase().includes(term);
        const inDesc = p.description.toLowerCase().includes(term);
        const inSuits = p.whoItSuits.toLowerCase().includes(term);
        const inTradeOffs = p.tradeOffs.toLowerCase().includes(term);
        const inCat = p.category.toLowerCase().includes(term);
        const inRetailer = (p.retailer || '').toLowerCase().includes(term);
        const inCompat = p.compatibility.some((c) => c.toLowerCase().includes(term));
        const inSpecs = p.specs.some(
          (s) => s.label.toLowerCase().includes(term) || s.value.toLowerCase().includes(term)
        );
        return inName || inTagline || inDesc || inSuits || inTradeOffs || inCat || inRetailer || inCompat || inSpecs;
      });
      if (!matchesAllTerms) return false;
    }

    // 3. Price slider filter
    if (p.samplePrice > maxPrice) {
      return false;
    }

    // 4. Portability filter
    if (selectedPortability !== 'all' && p.portability !== selectedPortability) {
      return false;
    }

    return true;
  });

  // Sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.samplePrice - b.samplePrice;
    if (sortBy === 'price-desc') return b.samplePrice - a.samplePrice;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const productCounts = categories.reduce((acc, cat) => {
    acc[cat.id] = products.filter((p) => p.category === cat.id).length;
    return acc;
  }, {} as Record<string, number>);

  const isAnyFilterActive = 
    selectedCategory !== 'all' || 
    selectedPortability !== 'all' || 
    maxPrice < 100 || 
    Boolean(searchQuery.trim());

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedPortability('all');
    setMaxPrice(100);
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero
        onExploreClick={() => {
          document.getElementById('gadgets-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onGuideClick={() => {
          document.getElementById('guides-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. Main Gadgets Catalog & Filter Matrix */}
      <section id="gadgets-section" className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Practical Everyday Tech
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#182230]">
                Explore Curated Gadgets
              </h2>
              <p className="text-xs sm:text-sm text-[#526171] max-w-xl">
                Real specifications, verified trade-offs, and direct retailer purchase links on every item.
              </p>
            </div>

            {/* Quick compare counter status */}
            {comparedProductIds.length > 0 && (
              <button
                onClick={onOpenComparison}
                className="inline-flex items-center gap-2 rounded-xl border border-[#0F766E] bg-[#CCFBF1]/50 px-4 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] transition-all shadow-xs"
              >
                <Sliders className="h-4 w-4" />
                <span>Compare {comparedProductIds.length} Selected Item{comparedProductIds.length === 1 ? '' : 's'}</span>
              </button>
            )}
          </div>

          {/* Prominent In-Page Live Search Bar */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-xs space-y-3">
            <div className="relative w-full">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-[#526171]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search gadgets by name, feature, or specification (e.g. 65W GaN, laptop riser, noise canceling)..."
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] pl-12 pr-10 py-3 text-sm text-[#182230] placeholder-[#526171] focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 p-0.5"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Popular Search Quick Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#526171]">
              <span className="font-semibold text-[#182230]">Popular searches:</span>
              {popularKeywords.map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => onSearchChange(keyword)}
                  className={`rounded-lg px-2.5 py-1 text-xs transition-colors border ${
                    searchQuery.toLowerCase() === keyword.toLowerCase()
                      ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F766E] font-semibold'
                      : 'border-[#E2E8F0] bg-[#FAFAF7] text-[#526171] hover:border-slate-300 hover:text-[#182230]'
                  }`}
                >
                  {keyword}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div id="categories-section">
            <CategoryPills
              categories={categories}
              selectedCategoryId={selectedCategory}
              onSelectCategory={setSelectedCategory}
              productCounts={productCounts}
            />
          </div>

          {/* Secondary Controls: Price Slider, Portability, Sorting & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-xs">
            
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {/* Portability Level */}
              <div className="flex items-center gap-2">
                <span className="text-[#526171] font-semibold">Portability:</span>
                <select
                  value={selectedPortability}
                  onChange={(e) => setSelectedPortability(e.target.value)}
                  className="rounded-lg border border-[#E2E8F0] bg-[#FAFAF7] px-2.5 py-1.5 text-xs text-[#182230] focus:border-[#0F766E] focus:outline-none"
                >
                  <option value="all">Any Portability</option>
                  <option value="Pocket-friendly">Pocket-friendly</option>
                  <option value="Backpack-ready">Backpack-ready</option>
                  <option value="Desk-bound">Desk-bound</option>
                </select>
              </div>

              {/* Price Cap Slider */}
              <div className="flex items-center gap-2">
                <span className="text-[#526171] font-semibold">Budget Under:</span>
                <input
                  type="range"
                  min="15"
                  max="100"
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-24 sm:w-28 accent-[#0F766E]"
                />
                <span className="font-heading font-bold text-[#182230] min-w-[36px]">
                  ${maxPrice}
                </span>
              </div>
            </div>

            {/* Sort Dropdown & Quick Reset */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-[#526171] font-semibold">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="rounded-lg border border-[#E2E8F0] bg-[#FAFAF7] px-2.5 py-1.5 text-xs text-[#182230] focus:border-[#0F766E] focus:outline-none"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

              {isAnyFilterActive && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs text-[#0F766E] hover:underline font-semibold flex items-center gap-1"
                >
                  <X className="h-3 w-3" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

          </div>

          {/* Active Filter Indicators */}
          <div className="flex items-center justify-between text-xs text-[#526171]">
            <span>
              Showing <strong className="text-[#182230]">{sortedProducts.length}</strong> gadget{sortedProducts.length === 1 ? '' : 's'}
              {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
            <span className="text-[11px] text-[#526171] hidden sm:inline">
              Amazon &amp; direct merchant purchase links verified
            </span>
          </div>

          {/* Products Grid */}
          {sortedProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-12 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAFAF7] text-[#526171]">
                <Filter className="h-6 w-6 text-[#0F766E]" />
              </div>
              <h3 className="font-heading text-lg font-bold text-[#182230]">
                No gadgets matched your search or filters
              </h3>
              <p className="text-xs text-[#526171] max-w-sm mx-auto">
                Try searching for a different keyword or click the button below to view the entire gadget catalog.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115E59]"
              >
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product) => {
                const categoryObj = categories.find((c) => c.id === product.category);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryName={categoryObj?.name || 'Everyday Tech'}
                    isCompared={comparedProductIds.includes(product.id)}
                    onToggleCompare={onToggleCompare}
                    onConfigureAffiliate={onConfigureAffiliate}
                  />
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* 3. Buying Guides Section */}
      <BuyingGuideSection
        guides={guides}
        products={products}
        onSelectProduct={onSelectProductForModal || (() => {})}
      />

      {/* 4. Editorial Standards & Affiliate Transparency */}
      <AboutSection />
    </div>
  );
};

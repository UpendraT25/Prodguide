import React, { useState } from 'react';
import type { Product, Category } from '../types';
import { Hero } from '../components/Hero';
import { CategoryPills } from '../components/CategoryPills';
import { ProductCard } from '../components/ProductCard';
import { Filter, Search, ShieldCheck, X } from 'lucide-react';

interface HomePageProps {
  products: Product[];
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onViewDetails: (product: Product) => void;
  onConfigureAffiliate: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onViewDetails,
  onConfigureAffiliate,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const featuredProduct = products.find((p) => p.featured) || products[0];

  const filteredProducts = products.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) {
      return false;
    }

    if (searchQuery.trim()) {
      const terms = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const matchesAllTerms = terms.every((term) => {
        return (
          p.name.toLowerCase().includes(term) ||
          p.tagline.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.whoItSuits.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          (p.retailer || '').toLowerCase().includes(term) ||
          p.specs.some(
            (s) => s.label.toLowerCase().includes(term) || s.value.toLowerCase().includes(term)
          )
        );
      });
      if (!matchesAllTerms) return false;
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.samplePrice - b.samplePrice;
    if (sortBy === 'price-desc') return b.samplePrice - a.samplePrice;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const productCounts = categories.reduce((acc, cat) => {
    acc[cat.id] = products.filter((p) => p.category === cat.id).length;
    return acc;
  }, {} as Record<string, number>);

  const isAnyFilterActive = selectedCategory !== 'all' || Boolean(searchQuery.trim());

  const handleResetFilters = () => {
    onSelectCategory('all');
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <div>
      {/* 1. Compact Affiliate Hero */}
      <Hero
        featuredProduct={featuredProduct}
        totalLinks={products.length}
        onExploreClick={() => {
          document.getElementById('links-section')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onViewFeaturedDetails={onViewDetails}
      />

      {/* 2. Single-Page Affiliate Links Grid */}
      <section id="links-section" className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Header & Sort */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                Direct Buying Links
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#182230]">
                Recommended Products
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-[#526171] font-semibold">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
                  className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs text-[#182230] focus:border-[#0F766E] focus:outline-none"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

              {isAnyFilterActive && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs text-[#0F766E] hover:underline font-semibold flex items-center gap-1"
                >
                  <X className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-[#526171]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search gadgets by name, category, or keyword (e.g. charger, flask, stand)..."
              className="w-full rounded-xl border border-[#E2E8F0] bg-white pl-11 pr-10 py-3 text-sm text-[#182230] placeholder-[#526171] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 p-0.5"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Pills */}
          <CategoryPills
            categories={categories}
            selectedCategoryId={selectedCategory}
            onSelectCategory={onSelectCategory}
            productCounts={productCounts}
          />

          {/* Count */}
          <div className="flex items-center justify-between text-xs text-[#526171]">
            <span>
              Showing <strong className="text-[#182230]">{sortedProducts.length}</strong> link{sortedProducts.length === 1 ? '' : 's'}
              {selectedCategory !== 'all' && ` in ${categories.find((c) => c.id === selectedCategory)?.name}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
            <span className="hidden sm:inline text-[11px]">
              Click <strong className="text-[#182230]">Buy</strong> to open retailer or <strong className="text-[#182230]">Copy Link</strong> to share
            </span>
          </div>

          {/* Product Grid */}
          {sortedProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-12 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAFAF7] text-[#0F766E]">
                <Filter className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-[#182230]">
                No matching affiliate links found
              </h3>
              <p className="text-xs text-[#526171] max-w-sm mx-auto">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115E59]"
              >
                <span>Show All Links</span>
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
                    onViewDetails={onViewDetails}
                    onConfigureAffiliate={onConfigureAffiliate}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Concise Affiliate Disclosure Section */}
      <section id="disclosure-section" className="pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-5">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-heading text-lg font-bold text-[#182230]">
                Affiliate Disclosure
              </h3>
              <p className="text-sm text-[#526171] leading-relaxed">
                ProdGuide is a reader-supported affiliate link page. As an Amazon Associate and affiliate partner, we may earn a commission from qualifying purchases made through the links above—at <strong className="text-[#182230]">no extra cost to you</strong>. Prices and availability are subject to change on the retailer&apos;s site.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

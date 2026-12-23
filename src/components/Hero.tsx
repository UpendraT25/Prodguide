import React, { useState } from 'react';
import type { Product } from '../types';
import {
  ArrowDown,
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  ShoppingCart,
  Tag,
} from 'lucide-react';

interface HeroProps {
  featuredProduct?: Product;
  totalLinks: number;
  onExploreClick: () => void;
  onViewFeaturedDetails: (product: Product) => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredProduct,
  totalLinks,
  onExploreClick,
  onViewFeaturedDetails,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyFeatured = () => {
    if (!featuredProduct) return;
    navigator.clipboard.writeText(featuredProduct.buyUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section className="relative overflow-hidden bg-[#FAFAF7] pt-10 pb-12 md:pt-14 md:pb-16 border-b border-[#E2E8F0]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(#182230 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className={featuredProduct ? 'lg:col-span-7 space-y-5' : 'lg:col-span-12 space-y-5 max-w-3xl'}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/20 bg-[#CCFBF1]/60 px-3.5 py-1 text-xs font-semibold text-[#0F766E]">
              <Tag className="h-3.5 w-3.5" />
              <span>{totalLinks} Curated Affiliate Links</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[#182230] leading-[1.12]">
              Handpicked gadgets. Direct buying links.
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-[#526171] leading-relaxed">
              Every recommended pick in one simple page—complete with quick specs, honest trade-offs, and direct affiliate links to buy or share.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#115E59]"
              >
                <span>Browse All Links</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <a
                href="#disclosure-section"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#182230] shadow-xs transition-all hover:border-[#CBD5E1] hover:bg-[#FAFAF7]"
              >
                <ShieldCheck className="h-4 w-4 text-[#0F766E]" />
                <span>Affiliate Disclosure</span>
              </a>
            </div>

            <p className="text-xs text-[#526171] pt-1">
              Disclosure: Some links on this page are affiliate links. If you buy through them, we may earn a small commission at no extra cost to you.
            </p>
          </div>

          {/* Right Featured Affiliate Pick */}
          {featuredProduct && (
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    <span className="flex h-2 w-2 rounded-full bg-[#0F766E]" />
                    <span>Featured Link</span>
                  </span>
                  <span className="rounded-md bg-[#CCFBF1] px-2.5 py-0.5 text-xs font-bold text-[#0F766E]">
                    {featuredProduct.currency}{featuredProduct.samplePrice}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onViewFeaturedDetails(featuredProduct)}
                  className="block relative h-44 w-full overflow-hidden rounded-xl bg-slate-100 text-left group"
                >
                  <img
                    src={featuredProduct.imageUrl}
                    alt={featuredProduct.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 right-2.5 rounded-md bg-[#0F766E] px-2 py-0.5 text-[10px] font-semibold text-white flex items-center gap-1">
                    <ShoppingCart className="h-2.5 w-2.5" />
                    <span>{featuredProduct.retailer || 'Amazon'}</span>
                  </span>
                </button>

                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => onViewFeaturedDetails(featuredProduct)}
                    className="text-left"
                  >
                    <h2 className="font-heading text-lg font-bold text-[#182230] hover:text-[#0F766E] transition-colors leading-snug">
                      {featuredProduct.name}
                    </h2>
                  </button>
                  <p className="text-xs text-[#526171] line-clamp-2">
                    {featuredProduct.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={featuredProduct.buyUrl}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115E59] transition-colors shadow-xs"
                  >
                    <span>Buy on {featuredProduct.retailer || 'Amazon'}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyFeatured}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all ${
                      copied
                        ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F766E]'
                        : 'border-[#E2E8F0] bg-white text-[#182230] hover:border-[#0F766E] hover:text-[#0F766E]'
                    }`}
                    title="Copy affiliate link"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Link'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

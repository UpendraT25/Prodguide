import React, { useState } from 'react';
import type { Product } from '../types';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Info,
  Link2,
  ShoppingCart,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  categoryName: string;
  onViewDetails: (product: Product) => void;
  onConfigureAffiliate: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  categoryName,
  onViewDetails,
  onConfigureAffiliate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(product.buyUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-all duration-200 hover:border-[#0F766E]/40 hover:shadow-md">
      <div>
        {/* Product Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="block h-full w-full text-left"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
            />
          </button>

          {/* Category Badge */}
          <div className="absolute top-2.5 left-2.5">
            <span className="rounded-md bg-[#182230]/85 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-white">
              {categoryName}
            </span>
          </div>

          {/* Retailer Badge */}
          <div className="absolute top-2.5 right-2.5">
            <span className="rounded-md bg-[#0F766E]/90 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-white tracking-wide flex items-center gap-1">
              <ShoppingCart className="h-2.5 w-2.5" />
              <span>{product.retailer || 'Amazon'}</span>
            </span>
          </div>

          {/* Edit Affiliate Link Icon */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onConfigureAffiliate(product);
            }}
            className="absolute bottom-2.5 right-2.5 rounded-lg bg-white/95 p-1.5 text-[#526171] hover:text-[#0F766E] hover:bg-white border border-[#E2E8F0] backdrop-blur-md transition-colors shadow-xs"
            title="Edit affiliate link for this product"
            aria-label={`Edit affiliate link for ${product.name}`}
          >
            <Link2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Title & Tagline */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              className="text-left"
            >
              <h3 className="font-heading text-lg font-bold text-[#182230] hover:text-[#0F766E] transition-colors leading-snug">
                {product.name}
              </h3>
            </button>
            <span className="font-heading text-base font-bold text-[#182230] whitespace-nowrap rounded-lg bg-[#FAFAF7] border border-[#E2E8F0] px-2.5 py-0.5">
              {product.currency}{product.samplePrice}
            </span>
          </div>

          <p className="text-xs font-medium text-[#0F766E]">
            {product.tagline}
          </p>

          <p className="text-xs text-[#526171] leading-relaxed line-clamp-2 pt-0.5">
            {product.description}
          </p>
        </div>

        {/* Compact Best For & Trade-off */}
        <div className="mt-3.5 space-y-2 text-xs">
          <div className="rounded-lg bg-teal-50/50 p-2.5 border border-teal-100">
            <span className="font-semibold text-[#0F766E] block text-[11px] mb-0.5">
              Best for:
            </span>
            <span className="text-[#182230] leading-snug text-[11.5px] line-clamp-2">
              {product.whoItSuits}
            </span>
          </div>

          <div className="rounded-lg bg-amber-50/60 p-2.5 border border-amber-200/60">
            <span className="font-semibold text-amber-800 flex items-center gap-1 text-[11px] mb-0.5">
              <AlertCircle className="h-3 w-3 text-amber-700" />
              <span>Keep in mind:</span>
            </span>
            <span className="text-[#182230] leading-snug text-[11.5px] line-clamp-2">
              {product.tradeOffs}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Affiliate Link Actions */}
      <div className="mt-5 pt-3 border-t border-[#E2E8F0] space-y-2">
        <a
          href={product.buyUrl}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#115E59] shadow-xs"
          title={`Buy ${product.name} on ${product.retailer || 'Amazon'}`}
        >
          <span>{product.affiliateLabel || `Buy on ${product.retailer || 'Amazon'}`}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition-all ${
              copied
                ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F766E]'
                : 'border-[#E2E8F0] bg-white text-[#182230] hover:border-[#0F766E] hover:text-[#0F766E]'
            }`}
            title="Copy affiliate link to clipboard"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
          </button>

          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2 text-xs font-semibold text-[#526171] hover:border-[#CBD5E1] hover:text-[#182230] transition-colors"
          >
            <Info className="h-3.5 w-3.5" />
            <span>Specs</span>
          </button>
        </div>
      </div>
    </article>
  );
};

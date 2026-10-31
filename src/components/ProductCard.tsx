import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { 
  AlertCircle, 
  Check, 
  ExternalLink, 
  Sliders, 
  ArrowRight,
  ShoppingCart,
  Link2
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  categoryName: string;
  isCompared: boolean;
  onToggleCompare: (product: Product) => void;
  onConfigureAffiliate: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  categoryName,
  isCompared,
  onToggleCompare,
  onConfigureAffiliate,
}) => {
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-all duration-200 hover:border-[#0F766E]/40 hover:shadow-md">
      
      {/* Top Media & Badges */}
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
          <Link to={`/product/${product.id}`} className="block h-full w-full">
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
            />
          </Link>
          
          {/* Top category & retailer badge */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="rounded-md bg-[#182230]/85 backdrop-blur-xs px-2.5 py-1 text-[11px] font-semibold text-white">
              {categoryName}
            </span>
          </div>

          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
            <span className="rounded-md bg-[#0F766E]/90 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-white tracking-wide flex items-center gap-1">
              <ShoppingCart className="h-2.5 w-2.5" />
              <span>{product.retailer || 'Amazon'}</span>
            </span>
          </div>

          {/* Floating Action Controls */}
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
            {/* Quick Affiliate Link Config */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onConfigureAffiliate(product);
              }}
              className="rounded-lg bg-white/90 p-1.5 text-[#526171] hover:text-[#0F766E] hover:bg-white border border-[#E2E8F0] backdrop-blur-md transition-colors"
              title="Edit affiliate link for this product"
            >
              <Link2 className="h-3 w-3" />
            </button>

            {/* Compare Toggle */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleCompare(product);
              }}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all backdrop-blur-md ${
                isCompared
                  ? 'bg-[#0F766E] text-white shadow-sm'
                  : 'bg-white/95 text-[#182230] hover:bg-white border border-[#E2E8F0]'
              }`}
              title="Toggle product for comparison"
            >
              {isCompared ? <Check className="h-3 w-3" /> : <Sliders className="h-3 w-3 text-[#0F766E]" />}
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
          </div>
        </div>

        {/* Content Header */}
        <div className="mt-4 space-y-1.5">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-heading text-lg font-bold text-[#182230] hover:text-[#0F766E] transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Tagline */}
          <p className="text-xs font-medium text-[#0F766E]">
            {product.tagline}
          </p>

          {/* Description */}
          <p className="text-xs text-[#526171] leading-relaxed line-clamp-2 pt-1">
            {product.description}
          </p>
        </div>

        {/* Price & Portability snapshot */}
        <div className="mt-3.5 flex items-center justify-between rounded-lg bg-[#FAFAF7] px-3 py-2 border border-[#E2E8F0]">
          <div>
            <span className="text-[10px] uppercase font-semibold text-[#526171] block">
              Estimated Price
            </span>
            <span className="font-heading text-base font-bold text-[#182230]">
              {product.currency}{product.samplePrice}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-semibold text-[#526171] block">
              Portability
            </span>
            <span className="text-xs font-semibold text-[#182230]">
              {product.portability}
            </span>
          </div>
        </div>

        {/* Editorial Breakdown: Who it suits & Honest Trade-off */}
        <div className="mt-3 space-y-2 text-xs">
          <div className="rounded-lg bg-teal-50/50 p-2.5 border border-teal-100">
            <span className="font-semibold text-[#0F766E] block text-[11px] mb-0.5">
              Who it suits:
            </span>
            <span className="text-[#182230] leading-snug text-[11.5px]">
              {product.whoItSuits}
            </span>
          </div>

          <div className="rounded-lg bg-amber-50/60 p-2.5 border border-amber-200/60">
            <span className="font-semibold text-amber-800 flex items-center gap-1 text-[11px] mb-0.5">
              <AlertCircle className="h-3 w-3 text-amber-700" />
              <span>Key trade-off:</span>
            </span>
            <span className="text-[#182230] leading-snug text-[11.5px]">
              {product.tradeOffs}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="mt-5 pt-3 border-t border-[#E2E8F0] flex items-center gap-2">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white py-2 text-xs font-semibold text-[#182230] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
        >
          <span>Full Specs</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        <a
          href={product.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#115E59] shadow-xs"
          title={`Buy ${product.name} on ${product.retailer || 'Amazon'}`}
        >
          <span>Buy on {product.retailer || 'Amazon'}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

    </div>
  );
};

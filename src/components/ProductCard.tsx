import React, { useState } from 'react';
import type { Product } from '../types';
import { Check, Copy, ExternalLink } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(product.buyUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden transition-all duration-200 hover:border-[#0F766E]/40 hover:shadow-md">
      <a
        href={product.buyUrl}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className="block aspect-[16/10] w-full overflow-hidden bg-slate-100"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </a>

      <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
        <h2 className="font-heading text-base font-bold text-[#182230] leading-snug">
          {product.name}
        </h2>

        <div className="flex items-center gap-2">
          <a
            href={product.buyUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#115E59]"
          >
            <span>Buy on {product.retailer || 'Amazon'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center justify-center rounded-xl border p-2.5 transition-colors ${
              copied
                ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F766E]'
                : 'border-[#E2E8F0] bg-white text-[#526171] hover:border-[#0F766E] hover:text-[#0F766E]'
            }`}
            title="Copy affiliate link"
            aria-label={`Copy link for ${product.name}`}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </article>
  );
};

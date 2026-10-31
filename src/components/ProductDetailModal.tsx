import React, { useEffect } from 'react';
import type { Product } from '../types';
import { 
  X, 
  ExternalLink, 
  AlertCircle, 
  CheckCircle2, 
  Sliders, 
  Info,
  Check,
  ShoppingCart
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  categoryName: string;
  isCompared: boolean;
  onClose: () => void;
  onToggleCompare: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  categoryName,
  isCompared,
  onClose,
  onToggleCompare,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#182230]/60 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E2E8F0] z-10 my-8">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4 bg-[#FAFAF7]">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#CCFBF1] px-2.5 py-0.5 text-xs font-semibold text-[#0F766E]">
              {categoryName}
            </span>
            <span className="rounded bg-teal-100 text-teal-800 px-2 py-0.5 text-[11px] font-semibold flex items-center gap-1">
              <ShoppingCart className="h-3 w-3" />
              <span>Available on {product.retailer || 'Amazon'}</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#526171] hover:bg-[#E2E8F0] hover:text-[#182230] transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="max-h-[75vh] overflow-y-auto px-6 py-6 space-y-6">
          
          {/* Main Info Hero */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-[#E2E8F0]">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
            
            <div className="md:col-span-7 space-y-3">
              <h2 className="font-heading text-2xl font-bold text-[#182230] leading-snug">
                {product.name}
              </h2>
              <p className="text-sm font-medium text-[#0F766E]">
                {product.tagline}
              </p>

              <div className="inline-flex items-baseline gap-2 rounded-lg bg-[#FAFAF7] border border-[#E2E8F0] px-3.5 py-2">
                <span className="text-xs uppercase font-semibold text-[#526171]">Estimated Price:</span>
                <span className="font-heading text-xl font-bold text-[#182230]">
                  {product.currency}{product.samplePrice}
                </span>
                <span className="text-[11px] text-[#526171]">on {product.retailer || 'Amazon'}</span>
              </div>

              <p className="text-sm text-[#526171] leading-relaxed pt-1">
                {product.description}
              </p>
            </div>
          </div>

          {/* Editorial Guide Cards: Who it Suits & Honest Trade-offs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Who It Suits */}
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F766E] uppercase tracking-wider">
                <CheckCircle2 className="h-4 w-4" />
                <span>Who It Suits Best</span>
              </div>
              <p className="text-xs text-[#182230] leading-relaxed">
                {product.whoItSuits}
              </p>
            </div>

            {/* Honest Trade-offs */}
            <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 uppercase tracking-wider">
                <AlertCircle className="h-4 w-4 text-amber-700" />
                <span>Known Limitations &amp; Trade-Offs</span>
              </div>
              <p className="text-xs text-[#182230] leading-relaxed">
                {product.tradeOffs}
              </p>
            </div>
          </div>

          {/* Usability & Compatibility Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] p-4 text-xs">
            <div>
              <span className="text-[#526171] block font-medium">Portability</span>
              <strong className="text-[#182230] font-semibold text-sm">{product.portability}</strong>
            </div>
            <div>
              <span className="text-[#526171] block font-medium">Ease of Use</span>
              <strong className="text-[#182230] font-semibold text-sm">{product.easeOfUse}</strong>
            </div>
            <div>
              <span className="text-[#526171] block font-medium">Value Context</span>
              <span className="text-[#182230] leading-tight block text-[11px]">{product.valueAssessment}</span>
            </div>
          </div>

          {/* Compatibility List */}
          <div>
            <h4 className="font-heading text-sm font-bold text-[#182230] mb-2">
              Verified Compatibility
            </h4>
            <div className="flex flex-wrap gap-2">
              {product.compatibility.map((item, idx) => (
                <span
                  key={idx}
                  className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs text-[#182230]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Scannable Specifications Table */}
          <div>
            <h4 className="font-heading text-sm font-bold text-[#182230] mb-2.5">
              Technical Specifications
            </h4>
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-left text-xs">
                <tbody>
                  {product.specs.map((spec, idx) => (
                    <tr 
                      key={idx} 
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAF7]'}
                    >
                      <td className="w-1/3 py-2.5 px-4 font-semibold text-[#526171] border-b border-[#E2E8F0]">
                        {spec.label}
                      </td>
                      <td className="w-2/3 py-2.5 px-4 font-medium text-[#182230] border-b border-[#E2E8F0]">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Editorial Transparency Guarantee */}
          <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] p-3 text-xs text-[#526171] space-y-1">
            <div className="flex items-center gap-1.5 text-[#182230] font-semibold">
              <Info className="h-3.5 w-3.5 text-[#0F766E]" />
              <span>ProdGuide Editorial Standards</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              We do not invent customer star ratings, lab claims, or fake discounts. Click the button below to view current pricing and availability on {product.retailer || 'Amazon'}.
            </p>
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E2E8F0] px-6 py-4 bg-[#FAFAF7]">
          <button
            onClick={() => onToggleCompare(product)}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
              isCompared
                ? 'border-[#0F766E] bg-[#CCFBF1] text-[#0F766E]'
                : 'border-[#CBD5E1] bg-white text-[#182230] hover:bg-slate-50'
            }`}
          >
            {isCompared ? <Check className="h-3.5 w-3.5" /> : <Sliders className="h-3.5 w-3.5" />}
            <span>{isCompared ? 'Remove from Comparison' : 'Compare with Other Gadgets'}</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/3 sm:w-auto rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#526171] hover:bg-slate-50"
            >
              Close
            </button>
            <a
              href={product.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#115E59] transition-all"
            >
              <span>View &amp; Buy on {product.retailer || 'Amazon'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

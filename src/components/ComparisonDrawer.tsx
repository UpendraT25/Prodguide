import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { X, Sliders, ExternalLink, Trash2 } from 'lucide-react';

interface ComparisonDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: Product[];
  onRemoveProduct: (productId: string) => void;
  onClearAll: () => void;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveProduct,
  onClearAll,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#182230]/65 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Comparison Modal Container */}
      <div className="relative w-full max-w-5xl h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E2E8F0] z-10 flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4 bg-[#FAFAF7]">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-[#CCFBF1] p-1.5 text-[#0F766E]">
              <Sliders className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-heading text-lg font-bold text-[#182230]">
                Side-by-Side Gadget Comparison
              </h2>
              <p className="text-xs text-[#526171]">
                Comparing {comparedProducts.length} selected everyday gadget{comparedProducts.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {comparedProducts.length > 0 && (
              <button
                onClick={onClearAll}
                className="flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-medium px-2 py-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#526171] hover:bg-[#E2E8F0] hover:text-[#182230]"
              aria-label="Close comparison"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          {comparedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="rounded-full bg-[#FAFAF7] p-4 text-[#526171] mb-3 border border-[#E2E8F0]">
                <Sliders className="h-8 w-8 text-[#0F766E]" />
              </div>
              <h3 className="font-heading text-lg font-bold text-[#182230]">
                No gadgets selected for comparison
              </h3>
              <p className="text-xs text-[#526171] max-w-sm mt-1">
                Click the "Compare" button on any product card in the catalog to line them up side-by-side here.
              </p>
              <button
                onClick={onClose}
                className="mt-5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115E59]"
              >
                Browse Gadgets Catalog
              </button>
            </div>
          ) : (
            <div className="min-w-[650px] space-y-6">
              
              {/* Product Header Cards Row */}
              <div 
                className="grid gap-4"
                style={{ gridTemplateColumns: `repeat(${comparedProducts.length}, minmax(220px, 1fr))` }}
              >
                {comparedProducts.map((p) => (
                  <div key={p.id} className="relative rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] p-4 flex flex-col justify-between">
                    <button
                      onClick={() => onRemoveProduct(p.id)}
                      className="absolute top-2 right-2 rounded-full bg-white p-1 text-[#526171] shadow-xs hover:text-rose-600 border border-[#E2E8F0]"
                      title="Remove product"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    
                    <div>
                      <Link 
                        to={`/product/${p.id}`} 
                        onClick={onClose}
                        className="block aspect-[16/10] rounded-lg overflow-hidden bg-slate-100 mb-3 border border-[#E2E8F0]"
                      >
                        <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                      </Link>
                      <Link 
                        to={`/product/${p.id}`} 
                        onClick={onClose}
                        className="font-heading text-sm font-bold text-[#182230] leading-snug hover:text-[#0F766E] transition-colors block"
                      >
                        {p.name}
                      </Link>
                      <p className="text-[11px] text-[#0F766E] font-medium mt-0.5">
                        {p.tagline}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#E2E8F0] flex items-center justify-between gap-2">
                      <span className="font-heading text-base font-bold text-[#182230]">
                        {p.currency}{p.samplePrice}
                      </span>
                      <a
                        href={p.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#115E59]"
                      >
                        <span>Buy on {p.retailer || 'Amazon'}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comparison Matrix Tables */}
              <div className="rounded-xl border border-[#E2E8F0] overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <tbody>
                    
                    {/* Row: Who It Suits */}
                    <tr className="border-b border-[#E2E8F0] bg-teal-50/40">
                      <td className="w-40 p-3.5 font-bold text-[#0F766E] bg-teal-50/70">
                        Who It Suits
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3.5 text-[#182230] leading-relaxed align-top">
                          {p.whoItSuits}
                        </td>
                      ))}
                    </tr>

                    {/* Row: Honest Trade-offs */}
                    <tr className="border-b border-[#E2E8F0] bg-amber-50/40">
                      <td className="w-40 p-3.5 font-bold text-amber-800 bg-amber-50/70">
                        Key Trade-Offs
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3.5 text-[#182230] leading-relaxed align-top">
                          {p.tradeOffs}
                        </td>
                      ))}
                    </tr>

                    {/* Row: Portability */}
                    <tr className="border-b border-[#E2E8F0] bg-white">
                      <td className="w-40 p-3.5 font-semibold text-[#526171] bg-[#FAFAF7]">
                        Portability
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3.5 font-medium text-[#182230]">
                          {p.portability}
                        </td>
                      ))}
                    </tr>

                    {/* Row: Ease of Use */}
                    <tr className="border-b border-[#E2E8F0] bg-white">
                      <td className="w-40 p-3.5 font-semibold text-[#526171] bg-[#FAFAF7]">
                        Ease of Use
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3.5 font-medium text-[#182230]">
                          {p.easeOfUse}
                        </td>
                      ))}
                    </tr>

                    {/* Row: Compatibility */}
                    <tr className="border-b border-[#E2E8F0] bg-white">
                      <td className="w-40 p-3.5 font-semibold text-[#526171] bg-[#FAFAF7]">
                        Compatibility
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3.5 text-[#182230]">
                          <div className="flex flex-wrap gap-1">
                            {p.compatibility.map((c, i) => (
                              <span key={i} className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px]">
                                {c}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Row: Value Assessment */}
                    <tr className="border-b border-[#E2E8F0] bg-white">
                      <td className="w-40 p-3.5 font-semibold text-[#526171] bg-[#FAFAF7]">
                        Value Assessment
                      </td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-3.5 text-[#526171] leading-relaxed">
                          {p.valueAssessment}
                        </td>
                      ))}
                    </tr>

                  </tbody>
                </table>
              </div>

            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[#E2E8F0] px-6 py-3 bg-[#FAFAF7] flex items-center justify-between text-xs text-[#526171]">
          <span>ProdGuide Honest Comparison &bull; As an affiliate, we earn from qualifying purchases.</span>
          <button
            onClick={onClose}
            className="rounded-lg bg-white border border-[#E2E8F0] px-4 py-1.5 font-semibold text-[#182230] hover:bg-slate-50"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};

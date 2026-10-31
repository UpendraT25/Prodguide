import React, { useState } from 'react';
import type { BuyingGuideArticle, Product } from '../types';
import { BookOpen, CheckCircle, Clock, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

interface BuyingGuideSectionProps {
  guides: BuyingGuideArticle[];
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const BuyingGuideSection: React.FC<BuyingGuideSectionProps> = ({
  guides,
  products,
  onSelectProduct,
}) => {
  const [expandedGuideId, setExpandedGuideId] = useState<string | null>(guides[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedGuideId(expandedGuideId === id ? null : id);
  };

  return (
    <section id="guides-section" className="py-16 bg-[#FAFAF7] border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0F766E]/20 bg-[#CCFBF1]/50 px-3 py-0.5 text-xs font-semibold text-[#0F766E]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Editorial Buying Guides</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#182230]">
            Clear advice before you spend a single dollar.
          </h2>
          <p className="text-base text-[#526171] leading-relaxed">
            We break down real-world specifications, avoiding promotional jargon so you know exactly what wattage, shape, or feature set fits your routine.
          </p>
        </div>

        {/* Guides List */}
        <div className="mt-10 space-y-6">
          {guides.map((guide) => {
            const isExpanded = expandedGuideId === guide.id;
            const recommended = products.filter((p) => guide.recommendedGadgetIds.includes(p.id));

            return (
              <div
                key={guide.id}
                className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-200 hover:border-[#0F766E]/40"
              >
                {/* Collapsed / Header View */}
                <div
                  onClick={() => toggleExpand(guide.id)}
                  className="cursor-pointer p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
                >
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="font-semibold text-[#0F766E] uppercase tracking-wider">
                        {guide.category}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="flex items-center gap-1 text-[#526171]">
                        <Clock className="h-3.5 w-3.5" />
                        {guide.readTime}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#182230] leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#526171]">
                      {guide.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] px-3.5 py-2 text-xs font-semibold text-[#182230] hover:bg-slate-100"
                    >
                      <span>{isExpanded ? 'Collapse' : 'Read Full Guide'}</span>
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Editorial Content */}
                {isExpanded && (
                  <div className="border-t border-[#E2E8F0] bg-[#FAFAF7]/50 px-6 py-6 space-y-6">
                    
                    {/* Key Takeaways Box */}
                    <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-4">
                      <h4 className="font-heading text-xs font-bold text-[#0F766E] uppercase tracking-wider mb-2.5">
                        Key Takeaways:
                      </h4>
                      <ul className="space-y-1.5 text-xs text-[#182230]">
                        {guide.keyTakeaways.map((takeaway, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-[#0F766E] flex-shrink-0 mt-0.5" />
                            <span>{takeaway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Article Paragraphs */}
                    <div className="space-y-3 text-xs sm:text-sm text-[#526171] leading-relaxed">
                      {guide.content.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Related Practical Gadgets */}
                    {recommended.length > 0 && (
                      <div className="pt-4 border-t border-[#E2E8F0]">
                        <h4 className="font-heading text-xs font-bold text-[#182230] uppercase tracking-wider mb-3">
                          Reviewed Gadgets Mentioned in this Guide:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {recommended.map((item) => (
                            <div
                              key={item.id}
                              onClick={() => onSelectProduct(item)}
                              className="group cursor-pointer rounded-xl border border-[#E2E8F0] bg-white p-3 flex items-center gap-3 hover:border-[#0F766E] transition-all"
                            >
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="h-12 w-12 rounded-lg object-cover flex-shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <h5 className="font-heading text-xs font-bold text-[#182230] truncate group-hover:text-[#0F766E]">
                                  {item.name}
                                </h5>
                                <span className="text-[11px] text-[#526171]">
                                  Sample Price: {item.currency}{item.samplePrice}
                                </span>
                              </div>
                              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#0F766E] group-hover:translate-x-0.5 transition-transform" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { ShieldCheck, Compass, AlertOctagon, HeartHandshake } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="standards-section" className="py-16 bg-white border-b border-[#E2E8F0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0F766E]/20 bg-[#CCFBF1]/50 px-3 py-0.5 text-xs font-semibold text-[#0F766E]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Our Editorial Standards</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#182230]">
            Why ProdGuide exists.
          </h2>
          <p className="text-base text-[#526171] leading-relaxed">
            Tech shopping has become noisy, cluttered with automated reviews, sponsor bias, and inflated claims. We created ProdGuide to provide clear, trustworthy guidance for everyday essentials.
          </p>
        </div>

        {/* 3 Core Commitments */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAFAF7] p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#182230]">
              Clear Choices, Zero Clutter
            </h3>
            <p className="text-xs text-[#526171] leading-relaxed">
              We focus on budget-conscious students, young professionals, and remote workers who want reliable solutions without spending hours dissecting forum threads.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAFAF7] p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <AlertOctagon className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#182230]">
              Mandatory Trade-Offs
            </h3>
            <p className="text-xs text-[#526171] leading-relaxed">
              Every single product listed on ProdGuide includes documented limitations—whether that is cable length, warmth under load, or compatibility nuances.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAFAF7] p-6 space-y-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-[#182230]">
              Transparent Disclosures
            </h3>
            <p className="text-xs text-[#526171] leading-relaxed">
              We do not invent customer reviews, test results, ratings, or false discounts. Demo products and sample prices are prominently labeled across the site.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

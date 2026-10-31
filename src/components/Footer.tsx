import React from 'react';
import { BrandLogo } from './BrandLogo';
import type { Category } from '../types';
import { ShieldCheck, Tag } from 'lucide-react';

interface FooterProps {
  categories: Category[];
  onSelectCategory: (id: string) => void;
  onOpenAffiliateSettings?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  onSelectCategory,
  onOpenAffiliateSettings,
}) => {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E2E8F0]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <BrandLogo size="lg" />
            <p className="text-xs text-[#526171] leading-relaxed max-w-sm pt-1">
              A clear, trustworthy guide to gadgets that make everyday life easier. Useful tech, honest trade-offs, and clear choices for budget-conscious students, remote workers, and daily shoppers.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FAFAF7] px-2.5 py-1 text-[11px] font-medium text-[#526171]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                <span>Zero fabricated ratings or false discounts</span>
              </span>
            </div>
          </div>

          {/* Categories Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-heading text-xs font-bold text-[#182230] uppercase tracking-wider">
              Gadget Categories
            </h4>
            <ul className="space-y-1.5 text-xs text-[#526171]">
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      onSelectCategory(c.id);
                      document.getElementById('gadgets-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-[#0F766E] transition-colors"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Affiliate & Transparency Disclosure */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading text-xs font-bold text-[#182230] uppercase tracking-wider">
              Affiliate Disclosure
            </h4>
            <p className="text-xs text-[#526171] leading-relaxed">
              ProdGuide participates in affiliate programs including Amazon Associates. As an affiliate, we earn from qualifying purchases at no extra cost to you.
            </p>
            {onOpenAffiliateSettings && (
              <div className="pt-2">
                <button
                  onClick={onOpenAffiliateSettings}
                  className="text-xs font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1"
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>Configure Affiliate ID &amp; Links</span>
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Bottom copyright & tagline */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#526171]">
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} ProdGuide.</span>
            <span>•</span>
            <span className="italic text-[#182230] font-medium">“Smart gadgets. Clear choices.”</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>Editorial Integrity</span>
            <span>•</span>
            <span>Amazon Associate Partner</span>
            <span>•</span>
            <span>Documented Limits</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

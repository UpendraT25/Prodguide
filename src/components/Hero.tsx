import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  BookOpen, 
  ShieldCheck, 
  CheckCircle2, 
  Tag,
  ExternalLink,
  ShoppingCart
} from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onGuideClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onGuideClick }) => {
  return (
    <section className="relative overflow-hidden bg-[#FAFAF7] pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#E2E8F0]">
      {/* Subtle background ambient grid for tech precision feel */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.035]" 
        style={{
          backgroundImage: `radial-gradient(#182230 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Editorial Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F766E]/20 bg-[#CCFBF1]/50 px-3.5 py-1 text-xs font-semibold text-[#0F766E]">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#0F766E]"></span>
              <span>Your everyday gadget guide</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#182230] leading-[1.12]">
              Find gadgets that make everyday life better.
            </h1>

            {/* Description */}
            <p className="max-w-2xl text-lg sm:text-xl text-[#526171] leading-relaxed font-normal">
              Explore useful tech, compare the essentials, and choose what fits your needs and budget.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#115E59] focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:ring-offset-2"
              >
                <span>Explore Gadgets</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={onGuideClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-6 py-3.5 text-sm font-semibold text-[#182230] shadow-sm transition-all hover:border-[#CBD5E1] hover:bg-[#FAFAF7] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
              >
                <BookOpen className="h-4 w-4 text-[#0F766E]" />
                <span>Read the Buying Guide</span>
              </button>
            </div>

            {/* Trust & Transparency Pillars */}
            <div className="pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#526171]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0F766E] flex-shrink-0" />
                <span>Documented trade-offs on every item</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#0F766E] flex-shrink-0" />
                <span>Zero fabricated reviews or hype</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-[#0F766E] flex-shrink-0" />
                <span>Direct Amazon &amp; store buying links</span>
              </div>
            </div>

          </div>

          {/* Right Visual Spotlight Card - Editorial Hero Preview */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-[#0F766E]"></span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    Curated Spotlight
                  </span>
                </div>
                <span className="rounded bg-[#CCFBF1] px-2.5 py-0.5 text-xs font-bold text-[#0F766E]">
                  Sample Price: $34
                </span>
              </div>

              {/* Sample Product Feature */}
              <div className="mt-4 space-y-4">
                <Link to="/product/pg-102" className="block relative h-48 w-full overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src="https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
                    alt="VoltStream 65W GaN Charger"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 rounded-md bg-[#182230]/85 backdrop-blur-xs px-2.5 py-1 text-[10px] font-semibold text-white">
                    Charging &amp; Power
                  </div>
                  <div className="absolute top-2.5 right-2.5 rounded-md bg-[#0F766E] px-2 py-0.5 text-[10px] font-semibold text-white flex items-center gap-1">
                    <ShoppingCart className="h-2.5 w-2.5" />
                    <span>Amazon</span>
                  </div>
                </Link>

                <div>
                  <Link to="/product/pg-102" className="block">
                    <h3 className="font-heading text-lg font-bold text-[#182230] hover:text-[#0F766E] transition-colors">
                      VoltStream 65W GaN Dual-Port
                    </h3>
                  </Link>
                  <p className="text-xs text-[#526171] mt-1 line-clamp-2">
                    Compact dual USB-C charger fast enough to power a laptop and smartphone simultaneously.
                  </p>
                </div>

                {/* Honest Editorial Preview */}
                <div className="rounded-lg bg-[#FAFAF7] p-3 border border-[#E2E8F0] text-xs space-y-1.5">
                  <div className="flex items-start gap-1.5">
                    <span className="font-semibold text-[#182230] min-w-[70px]">Suits:</span>
                    <span className="text-[#526171]">Commuters &amp; remote workers ditching heavy chargers.</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <span className="font-semibold text-amber-800 min-w-[70px]">Trade-off:</span>
                    <span className="text-[#526171]">Runs warm under continuous 65W full load; no cable included.</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 gap-3">
                  <Link
                    to="/product/pg-102"
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] bg-white py-2 text-xs font-semibold text-[#182230] hover:border-[#0F766E] hover:text-[#0F766E]"
                  >
                    <span>Full Review</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>

                  <a
                    href="https://www.amazon.com/s?k=65w+gan+charger+dual+usb-c"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] py-2 text-xs font-semibold text-white hover:bg-[#115E59]"
                  >
                    <span>Buy on Amazon</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

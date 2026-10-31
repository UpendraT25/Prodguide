import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { 
  Menu,
  X,
  Search,
  Sliders,
  Tag
} from 'lucide-react';

interface NavbarProps {
  comparisonCount: number;
  onOpenComparison: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenAffiliateSettings?: () => void;
  globalAffiliateTag?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  comparisonCount,
  onOpenComparison,
  searchQuery,
  onSearchChange,
  onOpenAffiliateSettings,
  globalAffiliateTag,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md transition-all shadow-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
        
        {/* Brand Wordmark & SVG Icon */}
        <Link to="/" className="cursor-pointer flex-shrink-0">
          <BrandLogo size="md" />
        </Link>

        {/* Center Search Bar (Always visible on desktop, high usability) */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-[#526171]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                const catalog = document.getElementById('gadgets-section');
                if (catalog && window.scrollY < 200 && e.target.value) {
                  catalog.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder="Search gadgets (e.g. charger, stand, screenbar)..."
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] pl-10 pr-9 py-2 text-xs text-[#182230] placeholder-[#526171] focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0F766E] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Center/Right Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#526171]">
          <button
            onClick={() => scrollTo('gadgets-section')}
            className="hover:text-[#0F766E] transition-colors"
          >
            Explore Gadgets
          </button>
          <button
            onClick={() => scrollTo('guides-section')}
            className="hover:text-[#0F766E] transition-colors"
          >
            Buying Guides
          </button>
          <button
            onClick={() => scrollTo('standards-section')}
            className="hover:text-[#0F766E] transition-colors"
          >
            Our Standards
          </button>
        </nav>

        {/* Right Action Area */}
        <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
          
          {/* Comparison Drawer Button */}
          <button
            onClick={onOpenComparison}
            className={`relative flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
              comparisonCount > 0
                ? 'border-[#0F766E] bg-[#CCFBF1]/50 text-[#0F766E]'
                : 'border-[#E2E8F0] bg-white text-[#526171] hover:border-[#CBD5E1]'
            }`}
            title="Open side-by-side comparison"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Compare</span>
            {comparisonCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#0F766E] text-[10px] font-bold text-white">
                {comparisonCount}
              </span>
            )}
          </button>

          {/* Quick Affiliate Tag Settings Button */}
          {onOpenAffiliateSettings && (
            <button
              onClick={onOpenAffiliateSettings}
              className="flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-teal-100 transition-colors"
              title="Set your Amazon Associate Affiliate Tag"
            >
              <Tag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {globalAffiliateTag ? `Tag: ${globalAffiliateTag}` : 'Set Affiliate ID'}
              </span>
            </button>
          )}

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#526171] hover:text-[#182230] hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-3">
          {/* Mobile Search */}
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#526171]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search gadgets..."
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] pl-9 pr-3 py-2 text-xs text-[#182230] focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <button
            onClick={() => scrollTo('gadgets-section')}
            className="block w-full text-left py-2 text-xs font-semibold text-[#182230]"
          >
            Explore Gadgets
          </button>
          <button
            onClick={() => scrollTo('guides-section')}
            className="block w-full text-left py-2 text-xs font-semibold text-[#182230]"
          >
            Buying Guides
          </button>
          <button
            onClick={() => scrollTo('standards-section')}
            className="block w-full text-left py-2 text-xs font-semibold text-[#182230]"
          >
            Our Editorial Standards
          </button>

          {onOpenAffiliateSettings && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAffiliateSettings();
              }}
              className="flex w-full items-center justify-between rounded-xl border border-teal-200 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-[#0F766E]"
            >
              <span className="flex items-center gap-2">
                <Tag className="h-3.5 w-3.5" />
                <span>Configure Affiliate Links &amp; ID</span>
              </span>
              <span className="text-[11px] underline">Manage</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};

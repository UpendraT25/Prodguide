import React, { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Menu, X, Search, Tag } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenAffiliateSettings?: () => void;
  globalAffiliateTag?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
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
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
        {/* Brand Logo (scrolls to top) */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer flex-shrink-0 text-left"
        >
          <BrandLogo size="md" />
        </button>

        {/* Center Search Input */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-[#526171]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                const section = document.getElementById('links-section');
                if (section && window.scrollY < 180 && e.target.value) {
                  section.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder="Search recommended gadgets & links..."
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] pl-10 pr-9 py-2 text-xs text-[#182230] placeholder-[#526171] focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#0F766E] transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Minimal Single-Page Anchor Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#526171]">
          <button
            type="button"
            onClick={() => scrollTo('links-section')}
            className="hover:text-[#0F766E] transition-colors"
          >
            All Links
          </button>
          <button
            type="button"
            onClick={() => scrollTo('disclosure-section')}
            className="hover:text-[#0F766E] transition-colors"
          >
            Disclosure
          </button>
        </nav>

        {/* Right Action Area */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          {onOpenAffiliateSettings && (
            <button
              type="button"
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

          <button
            type="button"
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
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#526171]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search gadgets & links..."
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] pl-9 pr-3 py-2 text-xs text-[#182230] focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => scrollTo('links-section')}
            className="block w-full text-left py-2 text-xs font-semibold text-[#182230]"
          >
            All Affiliate Links
          </button>
          <button
            type="button"
            onClick={() => scrollTo('disclosure-section')}
            className="block w-full text-left py-2 text-xs font-semibold text-[#182230]"
          >
            Affiliate Disclosure
          </button>

          {onOpenAffiliateSettings && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAffiliateSettings();
              }}
              className="flex w-full items-center justify-between rounded-xl border border-teal-200 bg-teal-50 px-3 py-2.5 text-xs font-semibold text-[#0F766E]"
            >
              <span className="flex items-center gap-2">
                <Tag className="h-3.5 w-3.5" />
                <span>Manage Affiliate Tag &amp; Links</span>
              </span>
              <span className="text-[11px] underline">Edit</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};

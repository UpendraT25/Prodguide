import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import { X, ExternalLink, Link2, Check, Tag } from 'lucide-react';

interface AffiliateLinkModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveAffiliateLink: (productId: string, newUrl: string, newRetailer: string) => void;
  onSaveGlobalTag?: (tag: string) => void;
  currentGlobalTag?: string;
}

export const AffiliateLinkModal: React.FC<AffiliateLinkModalProps> = ({
  product,
  isOpen,
  onClose,
  onSaveAffiliateLink,
  onSaveGlobalTag,
  currentGlobalTag = '',
}) => {
  const [affiliateUrl, setAffiliateUrl] = useState('');
  const [retailer, setRetailer] = useState('Amazon');
  const [globalTag, setGlobalTag] = useState(currentGlobalTag);
  const [copiedNotification, setCopiedNotification] = useState(false);

  useEffect(() => {
    if (product) {
      setAffiliateUrl(product.buyUrl || '');
      setRetailer(product.retailer || 'Amazon');
    }
  }, [product, isOpen]);

  if (!isOpen || !product) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (affiliateUrl.trim()) {
      onSaveAffiliateLink(product.id, affiliateUrl.trim(), retailer.trim());
      setCopiedNotification(true);
      setTimeout(() => {
        setCopiedNotification(false);
        onClose();
      }, 1200);
    }
  };

  const handleApplyGlobalTag = () => {
    if (globalTag.trim() && onSaveGlobalTag) {
      onSaveGlobalTag(globalTag.trim());
      // Append or replace tag in current input if Amazon link
      try {
        const url = new URL(affiliateUrl || product.buyUrl);
        url.searchParams.set('tag', globalTag.trim());
        setAffiliateUrl(url.toString());
      } catch (err) {
        // if not a valid full url, simply append
        setAffiliateUrl(`${affiliateUrl}&tag=${globalTag.trim()}`);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[#182230]/65 backdrop-blur-xs transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#E2E8F0] z-10 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4 bg-[#FAFAF7]">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-[#CCFBF1] p-1.5 text-[#0F766E]">
              <Link2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-[#182230]">
                Configure Affiliate Link
              </h3>
              <p className="text-[11px] text-[#526171]">
                Set your custom Amazon Associate or retailer tracking link
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#526171] hover:bg-[#E2E8F0] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 space-y-5 text-xs">
          
          {/* Target Product Summary */}
          <div className="flex items-center gap-3 rounded-xl bg-[#FAFAF7] p-3 border border-[#E2E8F0]">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-12 w-12 rounded-lg object-cover flex-shrink-0 border border-[#E2E8F0]"
            />
            <div className="min-w-0 flex-1">
              <h4 className="font-heading text-xs font-bold text-[#182230] truncate">
                {product.name}
              </h4>
              <p className="text-[11px] text-[#526171]">
                Estimated Price: <strong className="text-[#182230]">{product.currency}{product.samplePrice}</strong>
              </p>
            </div>
          </div>

          {/* Affiliate URL Input */}
          <div className="space-y-1.5">
            <label className="block font-semibold text-[#182230]">
              Affiliate Destination URL *
            </label>
            <input
              type="url"
              required
              value={affiliateUrl}
              onChange={(e) => setAffiliateUrl(e.target.value)}
              placeholder="https://www.amazon.com/dp/.../?tag=yourtag-20"
              className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs text-[#182230] focus:border-[#0F766E] focus:outline-none focus:ring-1 focus:ring-[#0F766E]"
            />
            <p className="text-[11px] text-[#526171]">
              The visitor will be taken here when clicking the "Buy on {retailer}" button.
            </p>
          </div>

          {/* Retailer Name */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block font-semibold text-[#182230]">
                Retailer Name
              </label>
              <input
                type="text"
                value={retailer}
                onChange={(e) => setRetailer(e.target.value)}
                placeholder="Amazon"
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#182230] focus:border-[#0F766E] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-semibold text-[#182230]">
                Verify Link
              </label>
              {affiliateUrl ? (
                <a
                  href={affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#FAFAF7] px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-teal-50 hover:border-teal-300 transition-colors"
                >
                  <span>Test Link</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <button
                  disabled
                  className="w-full rounded-xl border border-[#E2E8F0] bg-slate-50 px-3 py-2 text-xs text-slate-400 cursor-not-allowed"
                >
                  Enter URL first
                </button>
              )}
            </div>
          </div>

          {/* Global Amazon Associate Tag Quick Apply */}
          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#0F766E]">
              <span className="flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" />
                <span>Global Amazon Associate Tag</span>
              </span>
              <span className="text-[10px] font-normal text-[#526171]">Optional</span>
            </div>
            <p className="text-[11px] text-[#526171]">
              Enter your Amazon Associate Tag (e.g. <code className="bg-white px-1 py-0.5 rounded border border-teal-200">prodguide-20</code>) to automatically bind it across your store links.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={globalTag}
                onChange={(e) => setGlobalTag(e.target.value)}
                placeholder="e.g. prodguide-20"
                className="flex-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-xs text-[#182230] focus:outline-none focus:border-[#0F766E]"
              />
              <button
                type="button"
                onClick={handleApplyGlobalTag}
                className="rounded-lg bg-[#0F766E] px-3 py-1.5 font-semibold text-white hover:bg-[#115E59] text-xs"
              >
                Apply Tag
              </button>
            </div>
          </div>

          {/* Footer Controls */}
          <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#526171] hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#115E59] transition-all"
            >
              {copiedNotification ? (
                <>
                  <Check className="h-3.5 w-3.5 text-white" />
                  <span>Affiliate Link Saved!</span>
                </>
              ) : (
                <span>Save Affiliate Link</span>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

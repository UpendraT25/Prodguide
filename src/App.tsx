import React, { useState, useEffect } from 'react';
import type { Product } from './types';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
} from './data/initialData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AffiliateLinkModal } from './components/AffiliateLinkModal';

export const App: React.FC = () => {
  // --- Persistent State ---
  const [globalAffiliateTag, setGlobalAffiliateTag] = useState<string>(() => {
    return localStorage.getItem('prodguide_global_tag_v3') || 'prodguide-21';
  });

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('prodguide_products_v5');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved products', e);
    }
    return INITIAL_PRODUCTS;
  });

  const categories = INITIAL_CATEGORIES;

  useEffect(() => {
    localStorage.setItem('prodguide_products_v5', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('prodguide_global_tag_v3', globalAffiliateTag);
  }, [globalAffiliateTag]);

  // --- UI State (Single-Page) ---
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [configuringAffiliateProduct, setConfiguringAffiliateProduct] = useState<Product | null>(null);
  const [isGlobalAffiliateModalOpen, setIsGlobalAffiliateModalOpen] = useState(false);

  // --- Affiliate Link Handlers ---
  const handleSaveAffiliateLink = (productId: string, newUrl: string, newRetailer: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, buyUrl: newUrl, retailer: newRetailer, affiliateUrl: newUrl }
          : p
      )
    );
  };

  const handleSaveGlobalTag = (tag: string) => {
    setGlobalAffiliateTag(tag);
    if (!tag.trim()) return;

    setProducts((prev) =>
      prev.map((p) => {
        try {
          const url = new URL(p.buyUrl);
          if (url.hostname.includes('amazon.')) {
            url.searchParams.set('tag', tag.trim());
            return { ...p, buyUrl: url.toString(), affiliateUrl: url.toString() };
          }
        } catch {
          // ignore invalid URLs
        }
        return p;
      })
    );
  };

  const handleSelectCategoryFromFooter = (categoryId: string) => {
    setSelectedCategory(categoryId);
    const section = document.getElementById('links-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeCategoryName = activeProduct
    ? categories.find((c) => c.id === activeProduct.category)?.name || 'Everyday Tech'
    : '';

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#182230] font-sans antialiased flex flex-col selection:bg-[#CCFBF1] selection:text-[#0F766E]">
      {/* Single-Page Sticky Header */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenAffiliateSettings={() => {
          setConfiguringAffiliateProduct(products[0] || null);
          setIsGlobalAffiliateModalOpen(true);
        }}
        globalAffiliateTag={globalAffiliateTag}
      />

      {/* Main One-Page Affiliate Link Directory */}
      <main className="flex-1">
        <HomePage
          products={products}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onViewDetails={(product) => setActiveProduct(product)}
          onConfigureAffiliate={(product) => setConfiguringAffiliateProduct(product)}
        />
      </main>

      {/* Footer with Affiliate Disclosure */}
      <Footer
        categories={categories}
        onSelectCategory={handleSelectCategoryFromFooter}
        onOpenAffiliateSettings={() => {
          setConfiguringAffiliateProduct(products[0] || null);
          setIsGlobalAffiliateModalOpen(true);
        }}
      />

      {/* Inline Quick Details Modal (No Separate Page) */}
      <ProductDetailModal
        product={activeProduct}
        categoryName={activeCategoryName}
        onClose={() => setActiveProduct(null)}
        onConfigureAffiliate={(product) => {
          setActiveProduct(null);
          setConfiguringAffiliateProduct(product);
        }}
      />

      {/* Affiliate Link & Tag Customizer Modal */}
      <AffiliateLinkModal
        product={configuringAffiliateProduct}
        isOpen={Boolean(configuringAffiliateProduct) || isGlobalAffiliateModalOpen}
        onClose={() => {
          setConfiguringAffiliateProduct(null);
          setIsGlobalAffiliateModalOpen(false);
        }}
        onSaveAffiliateLink={handleSaveAffiliateLink}
        onSaveGlobalTag={handleSaveGlobalTag}
        currentGlobalTag={globalAffiliateTag}
      />
    </div>
  );
};

export default App;

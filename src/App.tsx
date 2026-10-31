import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import type { Product } from './types';
import { 
  INITIAL_CATEGORIES, 
  INITIAL_PRODUCTS, 
  INITIAL_GUIDES 
} from './data/initialData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ComparisonDrawer } from './components/ComparisonDrawer';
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
  const guides = INITIAL_GUIDES;

  useEffect(() => {
    localStorage.setItem('prodguide_products_v5', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('prodguide_global_tag_v3', globalAffiliateTag);
  }, [globalAffiliateTag]);

  // --- UI State ---
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [comparedProductIds, setComparedProductIds] = useState<string[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [configuringAffiliateProduct, setConfiguringAffiliateProduct] = useState<Product | null>(null);
  const [isGlobalAffiliateModalOpen, setIsGlobalAffiliateModalOpen] = useState(false);

  // --- Comparison Handlers ---
  const handleToggleCompare = (product: Product) => {
    setComparedProductIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        alert('You can compare up to 3 gadgets at a time for optimal side-by-side clarity.');
        return prev;
      }
      return [...prev, product.id];
    });
  };

  const handleRemoveCompare = (productId: string) => {
    setComparedProductIds((prev) => prev.filter((id) => id !== productId));
  };

  const handleClearCompare = () => {
    setComparedProductIds([]);
  };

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

    // Apply tag to all Amazon links across the catalog
    setProducts((prev) =>
      prev.map((p) => {
        try {
          const url = new URL(p.buyUrl);
          if (url.hostname.includes('amazon.')) {
            url.searchParams.set('tag', tag.trim());
            return { ...p, buyUrl: url.toString(), affiliateUrl: url.toString() };
          }
        } catch (e) {
          // ignore invalid URLs
        }
        return p;
      })
    );
  };

  const comparedProducts = products.filter((p) => comparedProductIds.includes(p.id));

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FAFAF7] text-[#182230] font-sans antialiased flex flex-col selection:bg-[#CCFBF1] selection:text-[#0F766E]">
        
        {/* Navigation Bar (No admin panel, pure editorial guide) */}
        <Navbar
          comparisonCount={comparedProductIds.length}
          onOpenComparison={() => setIsComparisonOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenAffiliateSettings={() => {
            // open global affiliate settings modal with first product as reference
            setConfiguringAffiliateProduct(products[0]);
            setIsGlobalAffiliateModalOpen(true);
          }}
          globalAffiliateTag={globalAffiliateTag}
        />

        {/* Main Application Routes */}
        <div className="flex-1">
          <Routes>
            {/* Landing & Full Catalog Page */}
            <Route
              path="/"
              element={
                <HomePage
                  products={products}
                  categories={categories}
                  guides={guides}
                  comparedProductIds={comparedProductIds}
                  onToggleCompare={handleToggleCompare}
                  onOpenComparison={() => setIsComparisonOpen(true)}
                  onConfigureAffiliate={(prod) => setConfiguringAffiliateProduct(prod)}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              }
            />

            {/* Dedicated Product Review & Affiliate Detail Page */}
            <Route
              path="/product/:id"
              element={
                <ProductDetailPage
                  products={products}
                  categories={categories}
                  comparedProductIds={comparedProductIds}
                  onToggleCompare={handleToggleCompare}
                  onSaveAffiliateLink={handleSaveAffiliateLink}
                  onSaveGlobalTag={handleSaveGlobalTag}
                  currentGlobalTag={globalAffiliateTag}
                />
              }
            />
          </Routes>
        </div>

        {/* Global Footer with Affiliate Disclosure */}
        <Footer
          categories={categories}
          onSelectCategory={() => {
            const section = document.getElementById('gadgets-section');
            if (section) {
              section.scrollIntoView({ behavior: 'smooth' });
            }
          }}
          onOpenAffiliateSettings={() => {
            setConfiguringAffiliateProduct(products[0]);
            setIsGlobalAffiliateModalOpen(true);
          }}
        />

        {/* Side-by-Side Comparison Modal */}
        <ComparisonDrawer
          isOpen={isComparisonOpen}
          onClose={() => setIsComparisonOpen(false)}
          comparedProducts={comparedProducts}
          onRemoveProduct={handleRemoveCompare}
          onClearAll={handleClearCompare}
        />

        {/* Affiliate Link Customizer Modal */}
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
    </BrowserRouter>
  );
};

export default App;

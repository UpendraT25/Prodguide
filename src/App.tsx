import React, { useState, useEffect } from 'react';
import type { Product } from './types';
import { INITIAL_PRODUCTS } from './data/initialData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

export const App: React.FC = () => {
  const [products] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('prodguide_products_v5');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved products', e);
    }
    return INITIAL_PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem('prodguide_products_v5', JSON.stringify(products));
  }, [products]);

  const [searchQuery, setSearchQuery] = useState<string>('');

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#182230] font-sans antialiased flex flex-col selection:bg-[#CCFBF1] selection:text-[#0F766E]">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1">
        <HomePage products={products} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </main>

      <Footer />
    </div>
  );
};

export default App;

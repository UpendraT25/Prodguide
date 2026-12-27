import React, { useState } from 'react';
import { INITIAL_PRODUCTS } from './data/initialData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';

export const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#182230] font-sans antialiased flex flex-col selection:bg-[#CCFBF1] selection:text-[#0F766E]">
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="flex-1">
        <HomePage
          products={INITIAL_PRODUCTS}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </main>

      <Footer />
    </div>
  );
};

export default App;

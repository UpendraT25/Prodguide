import React from 'react';
import type { Category } from '../types';
import { 
  Layout, 
  Zap, 
  Home, 
  Headphones, 
  Compass, 
  Package, 
  Grid 
} from 'lucide-react';

interface CategoryPillsProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelectCategory: (id: string) => void;
  productCounts: Record<string, number>;
}

export const CategoryPills: React.FC<CategoryPillsProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
  productCounts,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="h-4 w-4" />;
      case 'Zap': return <Zap className="h-4 w-4" />;
      case 'Home': return <Home className="h-4 w-4" />;
      case 'Headphones': return <Headphones className="h-4 w-4" />;
      case 'Compass': return <Compass className="h-4 w-4" />;
      case 'Package': return <Package className="h-4 w-4" />;
      default: return <Grid className="h-4 w-4" />;
    }
  };

  const totalCount = Object.values(productCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
        {/* All Categories Option */}
        <button
          onClick={() => onSelectCategory('all')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all border ${
            selectedCategoryId === 'all'
              ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-xs'
              : 'border-[#E2E8F0] bg-white text-[#526171] hover:border-[#CBD5E1] hover:text-[#182230]'
          }`}
        >
          <Grid className="h-3.5 w-3.5" />
          <span>All Categories</span>
          <span className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] ${
            selectedCategoryId === 'all' ? 'bg-white/20 text-white' : 'bg-[#FAFAF7] text-[#526171]'
          }`}>
            {totalCount}
          </span>
        </button>

        {/* Individual Categories */}
        {categories.map((cat) => {
          const isSelected = selectedCategoryId === cat.id;
          const count = productCounts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all border ${
                isSelected
                  ? 'border-[#0F766E] bg-[#0F766E] text-white shadow-xs'
                  : 'border-[#E2E8F0] bg-white text-[#526171] hover:border-[#CBD5E1] hover:text-[#182230]'
              }`}
            >
              {getIcon(cat.iconName)}
              <span>{cat.name}</span>
              <span className={`ml-1 rounded-full px-1.5 py-0.2 text-[10px] ${
                isSelected ? 'bg-white/20 text-white' : 'bg-[#FAFAF7] text-[#526171]'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

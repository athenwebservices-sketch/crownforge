
import React, { useState } from 'react';
import { Product, ProductCategory } from '../types';
import { SAMPLE_PRODUCTS } from '../constants';
import ProductCard from '../components/products/ProductCard';
import { useStore } from '../store/useStore';
import { SlidersHorizontal } from 'lucide-react';

interface ShopProps {
  onProductClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}

const ShopView: React.FC<ShopProps> = ({ onProductClick, onAddToCart }) => {
  const { goldRates } = useStore();
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'ALL'>('ALL');

  const filteredProducts = activeCategory === 'ALL' 
    ? SAMPLE_PRODUCTS 
    : SAMPLE_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 animate-in slide-in-from-bottom duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
        <div>
          <h1 className="text-5xl font-serif mb-2">The Collection</h1>
          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Discover Your Legacy</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => setActiveCategory('ALL')}
            className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${activeCategory === 'ALL' ? 'bg-luxury-black text-white' : 'bg-white border border-gray-100'}`}
          >
            All Pieces
          </button>
          {Object.values(ProductCategory).map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-luxury-black text-white' : 'bg-white border border-gray-100'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {filteredProducts.map(product => (
          <div key={product.id} onClick={() => onProductClick(product)}>
            <ProductCard 
              product={product} 
              goldRates={goldRates} 
              onAddToCart={() => onAddToCart(product)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopView;

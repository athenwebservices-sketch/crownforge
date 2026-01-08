
import React from 'react';
import { Product, GoldRate } from '../../types';
import { calculateProductPrice, formatCurrency } from '../../services/pricing';
import { ShoppingBag, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  goldRates: GoldRate;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, goldRates, onAddToCart }) => {
  const pricing = calculateProductPrice(product, goldRates);

  return (
    <div className="group space-y-6 bg-heritage-brown p-4 rounded-[2.5rem] border border-heritage-gold/10 transition-all hover:border-heritage-gold hover:shadow-2xl cursor-pointer">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-heritage-dark">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-heritage-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 space-x-4">
           <button 
             onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
             className="bg-heritage-gold text-heritage-dark p-3 rounded-full hover:bg-white transition-all"
           >
             <ShoppingBag size={18} />
           </button>
           <button className="bg-white/10 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/20 transition-all">
             <Eye size={18} />
           </button>
        </div>
      </div>
      
      <div className="text-center space-y-1 pb-2">
        <h3 className="font-serif text-lg text-heritage-parchment leading-tight group-hover:text-heritage-gold transition-colors uppercase tracking-tight">{product.name}</h3>
        <p className="text-heritage-gold font-bold text-sm tracking-[0.2em]">
          {formatCurrency(pricing.total)}
        </p>
        <div className="flex justify-center pt-2">
           <span className="text-[8px] uppercase tracking-[0.4em] text-heritage-parchment/30 font-bold">
             {product.category}
           </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

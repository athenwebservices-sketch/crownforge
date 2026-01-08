
import React from 'react';
import { Product } from '../types';
import { calculateProductPrice, formatCurrency } from '../services/pricing';
import { useStore } from '../store/useStore';
import { ArrowLeft, CheckCircle, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onBack: () => void;
}

const ProductDetailView: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  const { goldRates } = useStore();
  const pricing = calculateProductPrice(product, goldRates);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in duration-500">
      <button onClick={onBack} className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-luxury-black mb-12 transition-colors">
        <ArrowLeft size={16} />
        <span>Back to Collection</span>
      </button>

      <div className="grid md:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-6">
          <div className="rounded-[4rem] overflow-hidden aspect-square bg-luxury-cream">
            <img src={product.images[0]} className="w-full h-full object-cover" alt={product.name} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {product.images.map((img, i) => (
              <div key={i} className="rounded-3xl overflow-hidden aspect-square bg-luxury-cream">
                <img src={img} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity cursor-pointer" alt={`${product.name} view ${i}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Info Column */}
        <div className="space-y-10">
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gold-500">{product.category}</span>
            <h1 className="text-5xl font-serif text-luxury-black">{product.name}</h1>
            <p className="text-3xl font-serif text-gold-600">{formatCurrency(pricing.total)}</p>
            <p className="text-gray-500 leading-relaxed font-medium">{product.description}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Metal Purity:</span>
              <span className="text-xs font-bold">{product.purity}K {product.metal}</span>
            </div>
            <button 
              onClick={() => onAddToCart(product)}
              className="w-full bg-luxury-black text-white py-5 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-gold-500 transition-all shadow-xl"
            >
              Add to Collection
            </button>
          </div>

          {/* Pricing Breakdown Card */}
          <div className="bg-white border border-luxury-cream rounded-3xl p-8 space-y-4 shadow-sm">
            <h4 className="text-xs font-bold uppercase tracking-widest border-b border-luxury-cream pb-4 mb-4">Pricing Transparency</h4>
            <div className="flex justify-between text-xs font-medium">
              <span className="text-gray-400">Gold Value ({product.weightInGrams}g)</span>
              <span>{formatCurrency(pricing.metalCost)}</span>
            </div>
            <div className="flex justify-between text-xs font-medium">
              <span className="text-gray-400">Gemstone Value</span>
              <span>{formatCurrency(pricing.gemstoneCost)}</span>
            </div>
            <div className="flex justify-between text-xs font-medium">
              <span className="text-gray-400">Making Charges</span>
              <span>{formatCurrency(pricing.makingCharges)}</span>
            </div>
            <div className="flex justify-between text-xs font-medium pt-2 border-t border-luxury-cream">
              <span className="text-gray-400">GST (3%)</span>
              <span>{formatCurrency(pricing.gst)}</span>
            </div>
          </div>

          {/* Trust Attributes */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <ShieldCheck size={18} className="text-gold-500" />
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest">Certified</p>
                <p className="text-[10px] text-gray-400">BIS Hallmarked & GIA Certified</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Truck size={18} className="text-gold-500" />
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest">Insured</p>
                <p className="text-[10px] text-gray-400">Secure Global Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailView;

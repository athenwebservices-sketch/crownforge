
import React from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { SAMPLE_PRODUCTS } from '../../constants';
import { formatCurrency } from '../../services/pricing';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, onCheckout }) => {
  const { cart, removeFromCart } = useStore();
  const cartTotal = cart.reduce((acc, item) => acc + item.lockedPrice * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-heritage-dark/80 backdrop-blur-md transition-opacity" onClick={onClose}></div>
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-heritage-dark border-l border-heritage-gold/30 pointer-events-auto animate-in slide-in-from-right duration-500 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
          <div className="h-full flex flex-col py-6">
            <div className="px-8 flex justify-between items-center mb-12">
              <h2 className="text-3xl font-serif text-heritage-gold">Your Vault</h2>
              <button onClick={onClose} className="w-10 h-10 rounded-full border border-heritage-gold/20 flex items-center justify-center text-heritage-gold hover:bg-heritage-gold hover:text-heritage-dark transition-all">
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow px-8 overflow-y-auto space-y-8">
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-6">
                  <ShoppingBag size={64} className="mx-auto text-heritage-gold/20" />
                  <p className="text-heritage-parchment/40 italic font-light">The treasure chest is empty...</p>
                </div>
              ) : (
                cart.map((item) => {
                  const product = SAMPLE_PRODUCTS.find(p => p.id === item.productId);
                  return (
                    <div key={item.productId} className="flex space-x-6 py-6 border-b border-heritage-gold/10 last:border-0 group">
                      <div className="w-24 h-24 overflow-hidden rounded-2xl border border-heritage-gold/20">
                        <img src={product?.images[0]} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={product?.name} />
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-serif text-lg text-heritage-parchment group-hover:text-heritage-gold transition-colors">{product?.name}</h4>
                        <p className="text-[9px] uppercase tracking-widest text-heritage-parchment/30">Heritage Piece</p>
                        <div className="flex justify-between items-center pt-4">
                          <span className="text-sm font-bold text-heritage-gold">{formatCurrency(item.lockedPrice)}</span>
                          <button onClick={() => removeFromCart(item.productId)} className="text-[9px] uppercase font-bold text-red-400 hover:text-red-500 transition-colors">Relinquish</button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {cart.length > 0 && (
              <div className="px-8 pt-8 border-t border-heritage-gold/20 space-y-6 bg-heritage-brown/10">
                <div className="flex justify-between text-2xl font-serif text-heritage-parchment">
                  <span>Grand Total</span>
                  <span className="text-heritage-gold">{formatCurrency(cartTotal)}</span>
                </div>
                <button onClick={onCheckout} className="w-full bg-heritage-gold text-heritage-dark py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white transition-all shadow-2xl">
                  Secure The Collection
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;

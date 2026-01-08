
import React, { useState, useEffect } from 'react';
import { useStore } from './store/useStore';
import Header from './components/layout/Header';
import { SAMPLE_PRODUCTS } from './constants';
import { Product } from './types';
import { calculateProductPrice } from './services/pricing';

// Pages
import HomeView from './pages/Home';
import ShopView from './pages/Shop';
import ProductDetailView from './pages/ProductDetail';
import CheckoutView from './pages/Checkout';
import BespokeView from './pages/Bespoke';
import CartDrawer from './components/cart/CartDrawer';

export type ViewState = 'HOME' | 'SHOP' | 'PRODUCT_DETAIL' | 'CHECKOUT' | 'BESPOKE' | 'ACCOUNT';

const App: React.FC = () => {
  const { cart, addToCart, removeFromCart, goldRates } = useStore();
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedProduct]);

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('PRODUCT_DETAIL');
  };

  const handleAddToCart = (product: Product) => {
    addToCart({
      productId: product.id,
      quantity: 1,
      lockedPrice: calculateProductPrice(product, goldRates).total
    });
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-heritage-parchment text-heritage-dark selection:bg-heritage-gold selection:text-heritage-dark transition-all duration-500">
      <Header 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenNav={() => {}} 
        cartCount={cart.length}
        navigate={(view) => setCurrentView(view)}
      />

      <main>
        {currentView === 'HOME' && (
          <HomeView 
            onNavigateShop={() => setCurrentView('SHOP')} 
            onProductClick={navigateToProduct}
            onAddToCart={handleAddToCart}
          />
        )}
        
        {currentView === 'SHOP' && (
          <ShopView 
            onProductClick={navigateToProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'PRODUCT_DETAIL' && selectedProduct && (
          <ProductDetailView 
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onBack={() => setCurrentView('SHOP')}
          />
        )}

        {currentView === 'CHECKOUT' && (
          <CheckoutView 
            onSuccess={() => setCurrentView('HOME')}
          />
        )}

        {currentView === 'BESPOKE' && (
          <BespokeView />
        )}
      </main>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => {
          setIsCartOpen(false);
          setCurrentView('CHECKOUT');
        }}
      />

      <footer className="bg-heritage-dark text-heritage-parchment/40 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
             <div className="flex flex-col text-heritage-gold">
                <span className="text-3xl font-serif font-bold tracking-[0.4em] uppercase">Crownforge</span>
                <span className="text-[10px] uppercase tracking-[0.6em] mt-2">Heirloom Tradition</span>
             </div>
             <p className="text-[11px] leading-loose uppercase tracking-[0.2em] font-medium max-w-xs">
               Conserving ancestral craft for generations of global royalty. Established 1892.
             </p>
          </div>
          <div className="space-y-8">
            <h4 className="text-white text-[11px] font-bold uppercase tracking-[0.4em]">The Vault</h4>
            <ul className="text-[11px] space-y-4 font-bold uppercase tracking-[0.2em]">
              <li><button onClick={() => setCurrentView('SHOP')} className="hover:text-heritage-gold transition-colors">Heritage Collections</button></li>
              <li><button onClick={() => setCurrentView('BESPOKE')} className="hover:text-heritage-gold transition-colors">Bespoke Royal Studio</button></li>
              <li><button className="hover:text-heritage-gold transition-colors">Artisan Preservation</button></li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-white text-[11px] font-bold uppercase tracking-[0.4em]">Global Ateliers</h4>
            <ul className="text-[11px] space-y-4 font-bold uppercase tracking-[0.2em]">
              <li>Mumbai Sanctuary</li>
              <li>Dubai Imperial Gallery</li>
              <li>London Heritage Boutique</li>
            </ul>
          </div>
          <div className="space-y-8">
            <h4 className="text-white text-[11px] font-bold uppercase tracking-[0.4em]">Heritage Circle</h4>
            <p className="text-[10px] uppercase tracking-widest font-light">Join for royal preview access.</p>
            <div className="relative">
              <input type="email" placeholder="YOUR EMAIL ADDRESS" className="w-full bg-white/5 border-b border-heritage-gold/30 py-3 text-[10px] focus:outline-none focus:border-heritage-gold text-white uppercase tracking-[0.3em]" />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 text-center text-[9px] uppercase tracking-[0.6em] opacity-30 pt-16 border-t border-white/5">
          Crownforge Heritage Jewellers © 2024. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;

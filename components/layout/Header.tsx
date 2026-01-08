
import React from 'react';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import { ViewState } from '../../App';

interface HeaderProps {
  onOpenCart: () => void;
  onOpenNav: () => void;
  cartCount: number;
  navigate: (view: ViewState) => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart, onOpenNav, cartCount, navigate }) => {
  return (
    <div className="w-full z-50">
      {/* Top Brand Bar */}
      <div className="bg-heritage-parchment py-4 border-b border-heritage-gold/20">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="hidden md:block text-[10px] uppercase tracking-[0.3em] font-bold opacity-60">
            Heritage Artisan Vault
          </div>
          <button 
            onClick={() => navigate('HOME')} 
            className="text-3xl md:text-4xl font-serif font-bold tracking-[0.4em] text-heritage-dark uppercase transition-transform hover:scale-105"
          >
            Crownforge
          </button>
          <div className="flex items-center space-x-6">
            <Search size={18} className="text-heritage-dark/60 cursor-pointer hover:text-heritage-copper transition-colors" />
            <button 
              onClick={onOpenCart}
              className="relative p-2"
            >
              <ShoppingBag size={20} className="text-heritage-dark" />
              {cartCount > 0 && (
                <span className="absolute -top-0 -right-0 bg-heritage-copper text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-heritage-parchment">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Ornate Nav Bar */}
      <div className="bg-heritage-dark py-4 shadow-xl">
        <nav className="max-w-5xl mx-auto flex flex-wrap justify-center items-center gap-3 md:gap-4 px-4">
          {[
            { label: 'Home', view: 'HOME' },
            { label: 'Shop', view: 'SHOP' },
            { label: 'Collection', view: 'SHOP' },
            { label: 'About Us', view: 'HOME' },
            { label: 'Bespoke', view: 'BESPOKE' },
            { label: 'Reviews', view: 'HOME' },
            { label: 'Contact', view: 'HOME' }
          ].map((item) => (
            <button 
              key={item.label}
              onClick={() => navigate(item.view as ViewState)}
              className="nav-pill text-[10px] uppercase tracking-[0.2em] font-bold text-heritage-parchment whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Header;

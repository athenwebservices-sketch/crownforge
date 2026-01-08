
import React from 'react';
import { ArrowRight, Star, Award } from 'lucide-react';
import ProductCard from '../components/products/ProductCard';
import { SAMPLE_PRODUCTS } from '../constants';
import { useStore } from '../store/useStore';
import { Product } from '../types';

interface HomeProps {
  onNavigateShop: () => void;
  onProductClick: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}

const HomeView: React.FC<HomeProps> = ({ onNavigateShop, onProductClick, onAddToCart }) => {
  const { goldRates } = useStore();

  return (
    <div className="animate-in fade-in duration-1000 overflow-hidden">
      {/* Hero Section: Ornate Heritage Architecture */}
      <section className="bg-heritage-dark pt-12 pb-24 px-4 md:px-8 relative">
        <div className="max-w-7xl mx-auto relative z-10 section-frame p-8 md:p-16 bg-heritage-dark/50">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left Column: Organic Crownforge */}
            <div className="space-y-12">
               <div className="space-y-6">
                  <span className="text-heritage-gold text-[10px] uppercase tracking-[0.6em] italic font-bold">The Artisan Heritage</span>
                  <h1 className="text-6xl md:text-8xl font-serif text-heritage-parchment leading-none uppercase tracking-tighter">
                    Organic <br/> <span className="text-heritage-copper">Crownforge</span>
                  </h1>
                  <button 
                    onClick={onNavigateShop}
                    className="border-b border-heritage-gold/50 pb-2 text-[10px] uppercase tracking-[0.4em] text-heritage-gold hover:text-white transition-all flex items-center group"
                  >
                    Explore The Vault <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </button>
               </div>
               <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-heritage-brown shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200" 
                    className="w-full h-full object-cover transition-transform duration-[4s] hover:scale-105" 
                    alt="Heritage ornament display" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-heritage-dark/60 to-transparent"></div>
               </div>
            </div>

            {/* Right Column: Bridal Collections */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-12">
               <div className="space-y-4">
                  <h2 className="text-5xl md:text-7xl font-serif text-heritage-parchment leading-tight uppercase tracking-tight">
                    Bridal <br/> Collections.
                  </h2>
                  <p className="text-heritage-gold text-xs uppercase tracking-[0.3em] font-bold">Heirloom Tradition Since 1892</p>
               </div>
               <div className="grid grid-cols-2 gap-6 max-w-sm">
                  <div className="aspect-square rounded-full border-4 border-heritage-brown overflow-hidden shadow-xl ring-2 ring-heritage-gold/20">
                    <img 
                      src="https://images.unsplash.com/photo-1573408302354-010549b15265?q=80&w=600" 
                      className="w-full h-full object-cover" 
                      alt="Bridal ring detail" 
                    />
                  </div>
                  <div className="aspect-square rounded-full border-4 border-heritage-brown overflow-hidden shadow-xl ring-2 ring-heritage-gold/20">
                    <img 
                      src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=600" 
                      className="w-full h-full object-cover" 
                      alt="Artisan ornament" 
                    />
                  </div>
               </div>
            </div>
          </div>
          
          {/* Ornate Frame Decor */}
          <div className="ornate-corner corner-tl"></div>
          <div className="ornate-corner corner-tr"></div>
          <div className="ornate-corner corner-bl"></div>
          <div className="ornate-corner corner-br"></div>
        </div>
      </section>

      {/* Feature Grid: Essentials & Design Studio */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left Column: Feature Image */}
          <div className="lg:col-span-1">
            <div className="bg-heritage-brown p-3 rounded-[3rem] border border-heritage-gold/20 overflow-hidden shadow-2xl group cursor-pointer" onClick={onNavigateShop}>
               <div className="overflow-hidden rounded-[2.5rem] aspect-[3/4]">
                  <img 
                    src="https://images.unsplash.com/photo-1515562141207-7a18b5ce7142?q=80&w=800" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    alt="Heritage collection showcase" 
                  />
               </div>
               <div className="p-8 text-center space-y-2">
                 <p className="text-heritage-gold text-[10px] uppercase tracking-[0.5em] font-bold">The Heritage Set</p>
                 <h4 className="text-heritage-parchment text-3xl font-serif">Crownforge Essentials</h4>
               </div>
            </div>
          </div>

          {/* Middle Column: Stacked Categories */}
          <div className="flex flex-col justify-between gap-10">
             <div className="bg-heritage-brown/90 p-12 rounded-[3rem] border border-heritage-gold/10 flex flex-col items-center text-center space-y-6 flex-1 shadow-lg group">
                <h5 className="font-serif text-3xl text-heritage-gold leading-tight">Handcrafted <br/> Gold Filigree</h5>
                <button className="text-[10px] uppercase tracking-[0.4em] bg-heritage-gold/10 px-8 py-3 rounded-full text-heritage-gold font-bold hover:bg-heritage-gold hover:text-heritage-dark transition-all">
                  Browse Series
                </button>
             </div>
             <div className="bg-heritage-brown p-12 rounded-[3rem] border border-heritage-gold/10 flex flex-col items-center text-center space-y-6 flex-1 shadow-lg group">
                <h5 className="font-serif text-3xl text-heritage-gold leading-tight">Imperial <br/> Gemstone Inlay</h5>
                <button className="text-[10px] uppercase tracking-[0.4em] bg-heritage-gold/10 px-8 py-3 rounded-full text-heritage-gold font-bold hover:bg-heritage-gold hover:text-heritage-dark transition-all">
                  View Catalogue
                </button>
             </div>
          </div>

          {/* Right Column: Design Studio */}
          <div className="bg-white p-16 rounded-[3rem] shadow-2xl border border-heritage-cream space-y-12 flex flex-col justify-center">
             <h3 className="text-5xl font-serif text-heritage-dark uppercase leading-[1.1]">Crownforge <br/> Artisan Studio</h3>
             <div className="w-20 h-0.5 bg-heritage-copper"></div>
             <ul className="space-y-8">
               {['Premium Bridal Suites', 'Bespoke Royal Commissions', 'Traditional Casting Tech', 'Heritage Restoration'].map(item => (
                 <li key={item} className="text-[11px] uppercase tracking-[0.3em] font-bold text-heritage-dark/70 hover:text-heritage-copper cursor-pointer transition-colors flex items-center">
                   <span className="w-4 h-px bg-heritage-gold mr-4"></span>
                   {item}
                 </li>
               ))}
             </ul>
             <p className="text-sm text-heritage-dark/50 italic leading-relaxed font-light">
               "We weave stories into gold, preserving the legacy of the Crownforge masters for modern nobility."
             </p>
          </div>
        </div>
      </section>

      {/* Grid: Secondary Collection Highlights */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-heritage-cream p-12 rounded-[3rem] text-center space-y-4 flex flex-col justify-center border border-heritage-gold/20 shadow-sm">
           <h4 className="font-serif text-3xl uppercase leading-tight">Master <br/> Engravings</h4>
           <button className="text-[10px] font-bold uppercase tracking-[0.4em] border-b-2 border-heritage-dark pb-1 mx-auto mt-4">Read Narrative</button>
        </div>
        <div className="bg-heritage-brown p-12 rounded-[3rem] text-center space-y-6 flex flex-col justify-center text-heritage-gold border border-heritage-gold/20 shadow-lg">
           <h4 className="font-serif text-3xl uppercase leading-tight">Royal <br/> Bridal Trousseau</h4>
           <p className="text-[10px] tracking-[0.6em] font-bold uppercase opacity-60 italic">Limited Heritage Edit</p>
        </div>
        <div className="relative group overflow-hidden rounded-[3rem] border-2 border-heritage-gold/20 shadow-2xl aspect-square">
           <img 
              src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              alt="Artisan close-up" 
           />
           <div className="absolute inset-0 bg-heritage-dark/50 flex items-center justify-center p-8 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity">
              <h4 className="text-white font-serif text-3xl text-center uppercase tracking-widest">Master Selections</h4>
           </div>
        </div>
        <div className="bg-heritage-dark p-12 rounded-[3rem] text-center space-y-8 flex flex-col justify-center text-heritage-parchment border border-heritage-gold/20 shadow-2xl">
           <h4 className="font-serif text-3xl uppercase leading-tight tracking-tighter">Artisan <br/> Collections</h4>
           <button 
             onClick={onNavigateShop}
             className="text-[10px] font-bold uppercase tracking-[0.4em] bg-heritage-gold/20 py-4 rounded-full hover:bg-heritage-gold hover:text-heritage-dark transition-all"
           >
             Explore Vault
           </button>
        </div>
      </section>

      {/* Heritage Art Footer: The Conservatory */}
      <section className="py-32 max-w-5xl mx-auto px-6">
        <div className="border-t border-b border-heritage-gold/40 py-24 px-12 text-center relative bg-white/30 backdrop-blur-sm rounded-xl">
          {/* Decorative Float Icons */}
          <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 hidden lg:flex w-32 h-32 rounded-full border border-heritage-gold items-center justify-center bg-heritage-parchment shadow-2xl">
             <div className="w-24 h-24 rounded-full border border-heritage-gold flex items-center justify-center opacity-60">
               <Award size={32} className="text-heritage-gold" />
             </div>
          </div>
          <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 hidden lg:flex w-32 h-32 rounded-full border border-heritage-gold items-center justify-center bg-heritage-parchment shadow-2xl">
             <div className="w-24 h-24 rounded-full border border-heritage-gold flex items-center justify-center opacity-60">
               <Star size={32} className="text-heritage-gold" />
             </div>
          </div>

          <div className="space-y-12">
            <h2 className="text-5xl md:text-7xl font-serif text-heritage-dark uppercase tracking-tight">Heritage Art</h2>
            <div className="space-y-8 text-base text-heritage-dark/70 font-light max-w-2xl mx-auto leading-relaxed italic">
              <p>
                The Crownforge lineage represents a conservatory of ancestral craftsmanship, where every ornament is forged as a testament to aesthetic purity and royal tradition.
              </p>
              <p>
                From the organic flow of our filigree to the precision of our stone settings, we invite you to experience jewelry not as an accessory, but as a living cultural legacy.
              </p>
            </div>
            <button className="bg-heritage-dark text-white px-16 py-5 rounded-full text-[11px] uppercase tracking-[0.4em] font-bold hover:bg-heritage-copper transition-all shadow-2xl hover:scale-105 active:scale-95">
              Learn More About Our Craft
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;

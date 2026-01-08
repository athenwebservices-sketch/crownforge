
import React from 'react';

const BespokeSection: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-charcoal text-luxury-ivory overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold-400/5 rotate-12 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 z-10">
          <div className="space-y-4">
            <span className="text-gold-400 uppercase tracking-[0.3em] text-xs font-bold">Royal Concierge</span>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              Craft Your Legacy with <br/> 
              <span className="italic">Crownforge Bespoke</span>
            </h2>
            <p className="text-gray-400 max-w-lg font-light leading-relaxed">
              Experience the pinnacle of jewelry craftsmanship. Our master artisans collaborate with you 
              to bring your vision to life using the world's rarest stones and purest metals.
            </p>
          </div>
          
          <ul className="space-y-4">
            <li className="flex items-center space-x-4">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full"></span>
              <span className="text-sm tracking-wide">1-on-1 Consultation with Master Goldsmiths</span>
            </li>
            <li className="flex items-center space-x-4">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full"></span>
              <span className="text-sm tracking-wide">Sourcing of Conflict-Free, High-Grade Gemstones</span>
            </li>
            <li className="flex items-center space-x-4">
              <span className="w-1.5 h-1.5 bg-gold-400 rounded-full"></span>
              <span className="text-sm tracking-wide">3D Visualization & Hand-drawn Sketches</span>
            </li>
          </ul>

          <button className="border border-gold-400 text-gold-400 px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gold-400 hover:text-white transition-all duration-300">
            Start Your Commission
          </button>
        </div>

        <div className="relative group">
          <div className="aspect-[4/5] overflow-hidden">
            <img 
              src="https://picsum.photos/1000/1200?jewelry=art" 
              alt="Bespoke Craftsmanship" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[2s]"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-gold-400 p-8 text-luxury-black hidden md:block">
            <p className="text-2xl font-serif italic">"Every piece tells <br/> a royal story."</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BespokeSection;

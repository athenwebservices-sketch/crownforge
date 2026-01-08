
import React from 'react';
import { PenTool, Image as ImageIcon, MessageCircle, ArrowRight } from 'lucide-react';

const BespokeView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div className="space-y-10">
          <div className="space-y-4">
            <span className="text-gold-500 text-[10px] font-bold uppercase tracking-[0.4em]">One-of-a-Kind</span>
            <h1 className="text-6xl font-serif leading-tight">Crownforge Bespoke</h1>
            <p className="text-gray-500 leading-relaxed font-medium">
              Transform your legacy into a masterpiece. Our bespoke service offers you the privilege of creating entirely unique pieces of high jewelry under the guidance of our Master Goldsmiths.
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-gold-50 text-gold-500 rounded-2xl"><PenTool size={20} /></div>
              <div>
                <h4 className="font-serif text-lg">Sketch & Concept</h4>
                <p className="text-xs text-gray-400">Begin with a vision. Our artists create hand-drawn renderings of your piece.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-gold-50 text-gold-500 rounded-2xl"><ImageIcon size={20} /></div>
              <div>
                <h4 className="font-serif text-lg">Stone Curation</h4>
                <p className="text-xs text-gray-400">Direct sourcing of conflict-free diamonds and rare colored gemstones.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-luxury-cream p-12 rounded-[4rem] shadow-xl space-y-8">
          <h3 className="text-2xl font-serif">Request a Commission</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Occasion / Theme</label>
              <input placeholder="e.g., Heritage Wedding" className="w-full bg-luxury-ivory border-b border-luxury-cream py-3 px-1 text-sm focus:outline-none focus:border-gold-400" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Initial Investment Range</label>
              <select className="w-full bg-luxury-ivory border-b border-luxury-cream py-3 px-1 text-sm focus:outline-none">
                <option>₹5,00,000 - ₹15,00,000</option>
                <option>₹15,00,000 - ₹50,00,000</option>
                <option>₹50,00,000+</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Design Narrative</label>
              <textarea placeholder="Describe the story you want to tell..." className="w-full bg-luxury-ivory border-b border-luxury-cream py-3 px-1 text-sm focus:outline-none h-32" />
            </div>
            <button className="w-full bg-luxury-black text-white py-5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold-500 transition-all flex items-center justify-center space-x-2">
              <span>Send Commission Request</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BespokeView;

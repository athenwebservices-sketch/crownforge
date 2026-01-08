
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { formatCurrency } from '../services/pricing';
import { ShieldCheck, Lock, CreditCard, ChevronRight } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../constants';

interface CheckoutProps {
  onSuccess: () => void;
}

const CheckoutView: React.FC<CheckoutProps> = ({ onSuccess }) => {
  const { cart } = useStore();
  const [step, setStep] = useState(1);
  
  const total = cart.reduce((acc, item) => acc + item.lockedPrice * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <h2 className="text-3xl font-serif mb-4">Your vault is empty.</h2>
        <button onClick={onSuccess} className="text-gold-500 font-bold uppercase text-xs tracking-widest">Return to Boutique</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-12">
          <div className="flex items-center space-x-4 mb-8">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? 'bg-luxury-black text-white' : 'bg-gray-100'}`}>1</div>
            <div className="h-px w-8 bg-gray-100"></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? 'bg-luxury-black text-white' : 'bg-gray-100'}`}>2</div>
            <div className="h-px w-8 bg-gray-100"></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${step >= 3 ? 'bg-luxury-black text-white' : 'bg-gray-100'}`}>3</div>
          </div>

          {step === 1 && (
            <div className="space-y-8 animate-in slide-in-from-left duration-300">
              <h2 className="text-4xl font-serif">Shipping Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <input placeholder="First Name" className="bg-white border border-gray-100 px-6 py-4 rounded-2xl text-sm focus:outline-none focus:border-gold-400" />
                <input placeholder="Last Name" className="bg-white border border-gray-100 px-6 py-4 rounded-2xl text-sm focus:outline-none focus:border-gold-400" />
                <input placeholder="Email Address" className="md:col-span-2 bg-white border border-gray-100 px-6 py-4 rounded-2xl text-sm focus:outline-none focus:border-gold-400" />
                <input placeholder="Full Address" className="md:col-span-2 bg-white border border-gray-100 px-6 py-4 rounded-2xl text-sm focus:outline-none focus:border-gold-400" />
              </div>
              <button onClick={() => setStep(2)} className="bg-luxury-black text-white px-12 py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center space-x-2">
                <span>Next Step</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in slide-in-from-left duration-300">
              <h2 className="text-4xl font-serif">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-6 border border-gold-400 bg-gold-50 rounded-3xl cursor-pointer">
                   <div className="flex items-center space-x-4">
                      <CreditCard className="text-gold-500" />
                      <div>
                        <p className="text-sm font-bold uppercase tracking-widest">Razorpay / Secure Card</p>
                        <p className="text-[10px] text-gray-400">EMI & Netbanking Available</p>
                      </div>
                   </div>
                   <div className="w-5 h-5 rounded-full border-2 border-gold-500 flex items-center justify-center">
                     <div className="w-2.5 h-2.5 bg-gold-500 rounded-full"></div>
                   </div>
                </label>
              </div>
              <button onClick={() => setStep(3)} className="bg-luxury-black text-white px-12 py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center space-x-2">
                <span>Confirm Selection</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-20 space-y-6 animate-in zoom-in duration-500">
              <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck size={40} />
              </div>
              <h2 className="text-4xl font-serif">Order Authenticated</h2>
              <p className="text-gray-500 max-w-sm mx-auto">Your heritage pieces have been secured. Our craftsmen are preparing your bespoke packaging.</p>
              <button onClick={onSuccess} className="bg-luxury-black text-white px-12 py-4 rounded-full text-xs font-bold uppercase tracking-widest">Return Home</button>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white border border-luxury-cream rounded-[3rem] p-8 space-y-8 sticky top-32">
            <h3 className="font-serif text-2xl">Summary</h3>
            <div className="space-y-4">
              {cart.map(item => {
                const product = SAMPLE_PRODUCTS.find(p => p.id === item.productId);
                return (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-gray-400">{product?.name} x{item.quantity}</span>
                    <span className="font-bold">{formatCurrency(item.lockedPrice)}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-luxury-cream pt-4 space-y-2">
               <div className="flex justify-between text-lg font-serif">
                 <span>Grand Total</span>
                 <span className="text-gold-600 font-bold">{formatCurrency(total)}</span>
               </div>
               <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest flex items-center justify-center space-x-1">
                 <Lock size={10} />
                 <span>SSL Encrypted Transaction</span>
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutView;

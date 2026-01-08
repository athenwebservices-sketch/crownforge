
import { useState, useEffect, useCallback } from 'react';
import { CartItem, User, GoldRate } from '../types';
import { INITIAL_GOLD_RATES } from '../constants';

export const useStore = () => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cf_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [goldRates, setGoldRates] = useState<GoldRate>(INITIAL_GOLD_RATES);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cf_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === item.productId && i.variantId === item.variantId);
      if (existing) {
        return prev.map(i => i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(i => i.productId !== productId));
  }, []);

  const updateGoldRates = useCallback((newRates: GoldRate) => {
    setGoldRates(newRates);
  }, []);

  const login = (userData: User) => setUser(userData);
  const logout = () => setUser(null);

  return {
    user,
    cart,
    goldRates,
    isSidebarOpen,
    addToCart,
    removeFromCart,
    updateGoldRates,
    login,
    logout,
    setIsSidebarOpen,
  };
};

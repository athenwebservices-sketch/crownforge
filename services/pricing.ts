
import { GoldRate, Purity, Product, MetalType } from '../types';
import { GST_RATE } from '../constants';

export const calculateProductPrice = (product: Product, rates: GoldRate) => {
  let metalPricePerGram = 0;

  // Determine rate based on purity
  if (product.metal === MetalType.GOLD || product.metal === MetalType.ROSE_GOLD || product.metal === MetalType.WHITE_GOLD) {
    switch (product.purity) {
      case Purity.K24: metalPricePerGram = rates.karat24; break;
      case Purity.K22: metalPricePerGram = rates.karat22; break;
      case Purity.K18: metalPricePerGram = rates.karat18; break;
      default: metalPricePerGram = rates.karat18;
    }
  } else if (product.metal === MetalType.PLATINUM) {
    metalPricePerGram = 4500; // Flat estimate for demo
  }

  const metalCost = product.weightInGrams * metalPricePerGram;
  const gemstoneCost = product.stoneWeightInCarats * 85000; // Mock diamond/gem rate
  const makingCharges = product.baseMakingCharge;
  
  const subtotal = metalCost + gemstoneCost + makingCharges;
  const gst = subtotal * GST_RATE;
  const total = subtotal + gst;

  return {
    metalCost,
    gemstoneCost,
    makingCharges,
    gst,
    total: Math.round(total),
    subtotal: Math.round(subtotal)
  };
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

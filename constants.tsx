
import React from 'react';
import { ProductCategory, MetalType, Purity, Product } from './types';

export const INITIAL_GOLD_RATES = {
  karat24: 7250, // Per gram INR
  karat22: 6645,
  karat18: 5437,
  updatedAt: new Date().toISOString(),
};

export const GST_RATE = 0.03; // 3% for Jewelry in India

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    sku: 'CF-RNG-001',
    name: 'The Empress Emerald Ring',
    description: 'A handcrafted 18K yellow gold ring featuring a deep Colombian emerald surrounded by pavé diamonds.',
    category: ProductCategory.RINGS,
    metal: MetalType.GOLD,
    purity: Purity.K18,
    weightInGrams: 4.5,
    stoneWeightInCarats: 1.2,
    baseMakingCharge: 2500,
    images: ['https://picsum.photos/800/800?jewelry=1', 'https://picsum.photos/800/800?jewelry=2'],
    stock: 5,
    isHallmarked: true,
    certification: 'BIS Hallmark / GIA',
  },
  {
    id: 'p2',
    sku: 'CF-NEC-052',
    name: 'Royal Heritage Choker',
    description: 'Exquisite 22K gold bridal choker with intricate filigree work, inspired by Mughal heritage.',
    category: ProductCategory.BRIDAL,
    metal: MetalType.GOLD,
    purity: Purity.K22,
    weightInGrams: 42.8,
    stoneWeightInCarats: 0,
    baseMakingCharge: 8500,
    images: ['https://picsum.photos/800/800?jewelry=3', 'https://picsum.photos/800/800?jewelry=4'],
    stock: 2,
    isHallmarked: true,
    certification: 'BIS Hallmark',
  },
  {
    id: 'p3',
    sku: 'CF-EAR-112',
    name: 'Celestial Diamond Studs',
    description: 'Timeless platinum studs featuring VVS1 clarity brilliant-cut diamonds.',
    category: ProductCategory.EARRINGS,
    metal: MetalType.PLATINUM,
    purity: Purity.K18,
    weightInGrams: 2.1,
    stoneWeightInCarats: 1.0,
    baseMakingCharge: 1500,
    images: ['https://picsum.photos/800/800?jewelry=5'],
    stock: 12,
    isHallmarked: true,
    certification: 'IGI Certified',
  },
  {
    id: 'p4',
    sku: 'CF-BRC-099',
    name: 'Infinity Rose Gold Bracelet',
    description: '14K Rose Gold bracelet with a sleek infinity loop design for contemporary elegance.',
    category: ProductCategory.BRACELETS,
    metal: MetalType.ROSE_GOLD,
    purity: Purity.K14,
    weightInGrams: 8.4,
    stoneWeightInCarats: 0.1,
    baseMakingCharge: 3200,
    images: ['https://picsum.photos/800/800?jewelry=6'],
    stock: 8,
    isHallmarked: true,
    certification: 'BIS Hallmark',
  }
];

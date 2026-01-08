
export enum Purity {
  K24 = 24,
  K22 = 22,
  K18 = 18,
  K14 = 14
}

export enum MetalType {
  GOLD = 'GOLD',
  PLATINUM = 'PLATINUM',
  ROSE_GOLD = 'ROSE_GOLD',
  WHITE_GOLD = 'WHITE_GOLD'
}

export enum ProductCategory {
  RINGS = 'RINGS',
  NECKLACES = 'NECKLACES',
  EARRINGS = 'EARRINGS',
  BRACELETS = 'BRACELETS',
  BRIDAL = 'BRIDAL',
  BESPOKE = 'BESPOKE'
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: ProductCategory;
  metal: MetalType;
  purity: Purity;
  weightInGrams: number;
  stoneWeightInCarats: number;
  baseMakingCharge: number;
  images: string[];
  stock: number;
  isHallmarked: boolean;
  certification: string; // e.g., 'BIS Hallmark', 'GIA'
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  size: string;
  metalColor: string;
  stock: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'CUSTOMER' | 'ADMIN' | 'CRAFTSMAN';
  preferences: string[];
}

export interface Order {
  id: string;
  customerId: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  trackingId?: string;
}

export enum OrderStatus {
  CONFIRMED = 'CONFIRMED',
  CRAFTING = 'CRAFTING',
  QUALITY_CHECK = 'QUALITY_CHECK',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  RETURNED = 'RETURNED'
}

export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  lockedPrice: number; // Price when added to cart
}

export interface GoldRate {
  karat24: number;
  karat22: number;
  karat18: number;
  updatedAt: string;
}

export type Currency = 'USD' | 'AED' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  symbol: string;
  rate: number; // rate relative to USD
}

export const CURRENCY_MAP: Record<Currency, CurrencyConfig> = {
  USD: { symbol: '$', rate: 1.0 },
  AED: { symbol: 'AED ', rate: 3.67 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.78 },
};

export interface Product {
  id: string;
  sku: string;
  title: string;
  category: 'Ancient Coins' | 'Islamic Coins' | 'World Coins' | 'Antiquities' | 'Artifacts' | 'Medals & Tokens';
  price: number; // in USD (base price)
  era: string; // e.g. "4th Century BC", "Abbasid Period"
  dynasty?: string; // e.g. "Macedonian", "Umayyad", "Roman Empire"
  material: string; // e.g. "Gold", "Silver", "Bronze", "Terracotta"
  availability: 'In Stock' | 'Sold Out' | 'Reserved';
  images: string[]; // multi-image gallery
  description: string;
  historicalBackground: string;
  provenance: string; // origin/history of ownership
  condition: string; // e.g. "Good Very Fine (GVF)", "Near Mint (NM)"
  dimensions: string; // e.g. "21mm"
  weight: string; // e.g. "17.2g"
  certification?: string; // e.g. "NGC Certified Ch VF", "Self-certified with Certificate of Authenticity"
  viewsCount: number;
}

export interface Bid {
  id: string;
  bidderName: string;
  bidderEmail: string;
  amount: number; // in USD
  timestamp: string; // ISO string
}

export interface AuctionLot {
  id: string;
  sku: string;
  product: Product;
  estimateMin: number; // USD
  estimateMax: number; // USD
  currentBid: number; // USD
  startingBid: number; // USD
  endsAt: string; // ISO string date-time
  status: 'live' | 'upcoming' | 'closed';
  biddingHistory: Bid[];
  terms: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  addressLines: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  skuCodeList: string[];
  items: CartItem[];
  totalUSD: number;
  totalConverted: number;
  currency: Currency;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentStatus: 'Paid' | 'Unpaid';
  trackingNumber?: string;
  shippingAddress: ShippingAddress;
  invoiceUrl?: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  country: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  watchlist: string[]; // product IDs
  savedLots: string[]; // auction lot IDs
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  type?: 'museum' | 'private' | 'academic';
  badge?: string;
}

export interface SearchFilters {
  searchQuery: string;
  category: string;
  era: string;
  dynasty: string;
  material: string;
  availability: string;
  priceMin: number;
  priceMax: number;
}

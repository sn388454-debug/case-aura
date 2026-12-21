export type CategorySlug =
  | 'wall-decor'
  | 'vases'
  | 'table-decor'
  | 'lighting'
  | 'planters'
  | 'cushions'
  | 'mirrors'
  | 'storage';

export type CollectionSlug =
  | 'minimalist-living'
  | 'boho-aesthetic'
  | 'modern-indian'
  | 'cozy-bedroom'
  | 'elegant-dining'
  | 'nature-inspired';

export type PolicySlug =
  | 'faqs'
  | 'shipping'
  | 'returns'
  | 'privacy'
  | 'terms';

export type RoutePage =
  | 'home'
  | 'shop'
  | 'category'
  | 'collection'
  | 'product'
  | 'wishlist'
  | 'cart'
  | 'checkout'
  | 'auth'
  | 'about'
  | 'contact'
  | 'policy';

export interface RouteState {
  page: RoutePage;
  category?: CategorySlug;
  collection?: CollectionSlug;
  productId?: string;
  maxPrice?: number;
  search?: string;
  filter?: 'best-sellers' | 'new-arrivals';
  policy?: PolicySlug;
}

export interface ImageCrop {
  src: string;
  position?: string; // CSS object-position
  scale?: number; // subtle zoom for distinct product framing
  alt: string;
  tint?: string; // optional subtle warm backdrop tone
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  collections: CollectionSlug[];
  price: number; // Selling price in INR
  mrp: number; // Original MRP in INR
  rating: number;
  reviewCount: number;
  tag?: 'Best Seller' | 'New Arrival' | 'Value Pick' | 'Limited Run';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  images: ImageCrop[];
  description: string;
  material: string;
  dimensions: string;
  weight: string;
  careInstructions: string;
  colors: ProductColorOption[];
  specifications: { label: string; value: string }[];
  reviews: ProductReview[];
  inStock: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  startingPrice: number;
  image: ImageCrop;
}

export interface CollectionInfo {
  slug: CollectionSlug;
  name: string;
  subtitle: string;
  description: string;
  image: ImageCrop;
}

export interface CartItem {
  productId: string;
  color: string;
  quantity: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  pinCode: string;
}

export interface OrderRecord {
  id: string;
  placedAt: string;
  items: Array<{
    productId: string;
    name: string;
    color: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pinCode: string;
  };
}

export interface InspirationItem {
  id: string;
  handle: string;
  caption: string;
  roomLabel: string;
  image: ImageCrop;
  featuredProductId: string;
}

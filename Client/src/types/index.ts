export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  images: any[];
  category: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  description: string;
  features: string[];
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
}

export interface Address {
  id: string;
  name: string;
  mobile: string;
  pincode: string;
  address: string;
  locality: string;
  city: string;
  state: string;
  type: 'home' | 'work';
}

export interface Coupon {
  code: string;
  discount: number;
  minPurchase: number;
  description: string;
}

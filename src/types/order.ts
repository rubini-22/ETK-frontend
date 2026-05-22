import type { Product } from './product';

export interface CartItem {
  product: Product;
  qty: number;
}

export interface Coupon {
  code: string;
  discount: number;
}

export interface OrderSummary {
  subtotal: number;
  delivery: number;
  gst: number;
  discount: number;
  total: number;
}

import { APP_CONFIG } from './config';
import { CartItem } from './types';

// Reusable formatting and calculation helpers (corresponding to temp/js/helpers.js)
export function formatPrice(amount: number): string {
  return `${APP_CONFIG.currency}${amount}`;
}

export function calculateSubtotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

export function generateOrderId(): string {
  return APP_CONFIG.orderPrefix + Math.floor(100000 + Math.random() * 900000);
}

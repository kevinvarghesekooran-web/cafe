import { APP_CONFIG } from './config';
import { CartItem } from './types';

// SSR-safe localStorage read, write, and clear helpers (corresponding to temp/js/storage.js)
export function getStoredCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(APP_CONFIG.cartStorageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredCart(cart: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(APP_CONFIG.cartStorageKey, JSON.stringify(cart));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

export function clearStoredCart(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(APP_CONFIG.cartStorageKey);
  } catch {
    // Ignore storage errors
  }
}

'use client';

import { CartItem, CustomerDetails, ReceiptData } from '@/lib/types';
import CartPanel from './CartPanel';
import OrderSuccess from './OrderSuccess';
import ReceiptView from './ReceiptView';

export type SidebarView = 'cart' | 'receipt' | 'success';

interface CartSidebarProps {
  cart: CartItem[];
  view: SidebarView;
  receipt: ReceiptData | null;
  onIncrease: (key: string) => void;
  onDecrease: (key: string) => void;
  onRemove: (key: string) => void;
  onCheckoutSubmit: (details: CustomerDetails) => void;
  onInvalidPhone: () => void;
  onBackToCart: () => void;
  onConfirmOrder: () => void;
  onNewOrder: () => void;
}

// Sticky right sidebar switching between empty cart, cart, receipt, and order success
export default function CartSidebar({
  cart,
  view,
  receipt,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckoutSubmit,
  onInvalidPhone,
  onBackToCart,
  onConfirmOrder,
  onNewOrder
}: CartSidebarProps) {
  return (
    <aside className="sidebar-column" id="cart">
      <h2 className="section-title sidebar-title">Your Order &amp; Bill</h2>

      {view === 'success' ? (
        <OrderSuccess onNewOrder={onNewOrder} />
      ) : view === 'receipt' && receipt ? (
        <ReceiptView
          receipt={receipt}
          onBackToCart={onBackToCart}
          onConfirmOrder={onConfirmOrder}
        />
      ) : cart.length === 0 ? (
        <div id="emptyCart" className="empty-cart">
          <p>Your cart is currently empty. Add something delicious from the menu!</p>
          <a href="#menu" className="btn btn-primary">
            Browse Menu
          </a>
        </div>
      ) : (
        <CartPanel
          cart={cart}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
          onRemove={onRemove}
          onCheckoutSubmit={onCheckoutSubmit}
          onInvalidPhone={onInvalidPhone}
        />
      )}
    </aside>
  );
}

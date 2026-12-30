'use client';

import { useCallback, useState } from 'react';
import { useCart } from '@/hooks/useCart';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/hooks/useToast';
import { APP_CONFIG } from '@/lib/config';
import { calculateSubtotal, generateOrderId } from '@/lib/helpers';
import { CustomerDetails, MenuItem, ReceiptData } from '@/lib/types';
import CartSidebar, { SidebarView } from './CartSidebar';
import CustomizeModal from './CustomizeModal';
import Footer from './Footer';
import Hero from './Hero';
import MenuSection from './MenuSection';
import Navbar from './Navbar';
import Toast from './Toast';

// Main app orchestrator (corresponding to temp/js/app.js + temp/index.html body)
export default function CafeApp() {
  const { message, visible, showToast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const {
    cart,
    totalItems,
    addToCart,
    increaseItemQty,
    decreaseItemQty,
    removeItemFromCart,
    clearCart
  } = useCart(showToast);

  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [sidebarView, setSidebarView] = useState<SidebarView>('cart');
  const [receipt, setReceipt] = useState<ReceiptData | null>(null);

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      const defaultChoices = (item.customizations || [])
        .filter((g) => g.type === 'single' && g.choices.length > 0)
        .map((g) => g.choices[0].name);
      const summary = defaultChoices.join(' • ');
      addToCart({
        ...item,
        cartKey: `${item.id}::${summary}`,
        customSummary: summary
      });
      setSidebarView('cart');
    },
    [addToCart]
  );

  const handleConfirmCustomize = useCallback(
    (item: MenuItem, summary: string, extraTotal: number) => {
      addToCart({
        ...item,
        cartKey: `${item.id}::${summary}`,
        price: item.price + extraTotal,
        customSummary: summary
      });
      setCustomizingItem(null);
      setSidebarView('cart');
    },
    [addToCart]
  );

  const handleIncrease = useCallback(
    (key: string) => {
      increaseItemQty(key);
      setSidebarView('cart');
    },
    [increaseItemQty]
  );

  const handleDecrease = useCallback(
    (key: string) => {
      decreaseItemQty(key);
      setSidebarView('cart');
    },
    [decreaseItemQty]
  );

  const handleRemove = useCallback(
    (key: string) => {
      removeItemFromCart(key);
      setSidebarView('cart');
    },
    [removeItemFromCart]
  );

  const handleCheckoutSubmit = useCallback(
    (details: CustomerDetails) => {
      if (cart.length === 0) return;
      const subtotal = calculateSubtotal(cart);
      const total = subtotal + APP_CONFIG.serviceFee;
      setReceipt({
        ...details,
        orderId: generateOrderId(),
        date: new Date().toLocaleString(),
        items: cart,
        subtotal,
        serviceFee: APP_CONFIG.serviceFee,
        total
      });
      setSidebarView('receipt');
    },
    [cart]
  );

  const handleInvalidPhone = useCallback(() => {
    showToast('Please enter a valid 10-digit phone number.');
  }, [showToast]);

  const handleConfirmOrder = useCallback(() => {
    clearCart();
    setReceipt(null);
    setSidebarView('success');
    showToast('Order confirmed!');
  }, [clearCart, showToast]);

  const handleNewOrder = useCallback(() => {
    setSidebarView('cart');
  }, []);

  return (
    <>
      <Navbar totalItems={totalItems} theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <main className="section bg-light">
        <div className="container main-layout">
          <MenuSection
            onCustomize={setCustomizingItem}
            onQuickAdd={handleQuickAdd}
          />
          <CartSidebar
            cart={cart}
            view={sidebarView}
            receipt={receipt}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove={handleRemove}
            onCheckoutSubmit={handleCheckoutSubmit}
            onInvalidPhone={handleInvalidPhone}
            onBackToCart={() => setSidebarView('cart')}
            onConfirmOrder={handleConfirmOrder}
            onNewOrder={handleNewOrder}
          />
        </div>
      </main>
      <Footer />
      <CustomizeModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onConfirm={handleConfirmCustomize}
      />
      <Toast message={message} visible={visible} />
    </>
  );
}

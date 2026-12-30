'use client';

import { APP_CONFIG } from '@/lib/config';
import { calculateSubtotal, formatPrice } from '@/lib/helpers';
import { CartItem, CustomerDetails } from '@/lib/types';
import CheckoutForm from './CheckoutForm';

interface CartPanelProps {
  cart: CartItem[];
  onIncrease: (key: string) => void;
  onDecrease: (key: string) => void;
  onRemove: (key: string) => void;
  onCheckoutSubmit: (details: CustomerDetails) => void;
  onInvalidPhone: () => void;
}

// Cart items list and summary panel (corresponding to temp/js/cart-render.js)
export default function CartPanel({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckoutSubmit,
  onInvalidPhone
}: CartPanelProps) {
  const subtotal = calculateSubtotal(cart);
  const total = subtotal + APP_CONFIG.serviceFee;

  return (
    <div id="cartLayout" className="cart-layout">
      <div className="cart-items-panel" id="cartItems">
        {cart.map((item) => {
          const key = item.cartKey || String(item.id);
          return (
            <div className="cart-item" key={key}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                {item.customSummary && (
                  <span className="cart-item-custom">{item.customSummary}</span>
                )}
                <span className="cart-item-price">{formatPrice(item.price)} each</span>
              </div>
              <div className="qty-controls">
                <button
                  className="qty-btn decrease-btn"
                  type="button"
                  aria-label={`Decrease quantity of ${item.name}`}
                  onClick={() => onDecrease(key)}
                >
                  -
                </button>
                <span className="qty-value">{item.qty}</span>
                <button
                  className="qty-btn increase-btn"
                  type="button"
                  aria-label={`Increase quantity of ${item.name}`}
                  onClick={() => onIncrease(key)}
                >
                  +
                </button>
              </div>
              <button
                className="remove-btn"
                type="button"
                onClick={() => onRemove(key)}
              >
                Remove
              </button>
            </div>
          );
        })}
      </div>

      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div className="summary-row">
          <span>Subtotal</span>
          <span id="subtotal">{formatPrice(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Service / Delivery Fee</span>
          <span id="deliveryFee">{formatPrice(APP_CONFIG.serviceFee)}</span>
        </div>
        <div className="summary-row summary-total">
          <span>Total</span>
          <span id="totalAmount">{formatPrice(total)}</span>
        </div>

        <CheckoutForm onSubmit={onCheckoutSubmit} onInvalidPhone={onInvalidPhone} />
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { formatPrice } from '@/lib/helpers';
import { ReceiptData } from '@/lib/types';

interface ReceiptViewProps {
  receipt: ReceiptData;
  onBackToCart: () => void;
  onConfirmOrder: () => void;
}

// Receipt / bill view component (corresponding to temp/js/receipt.js)
export default function ReceiptView({
  receipt,
  onBackToCart,
  onConfirmOrder
}: ReceiptViewProps) {
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    receiptRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [receipt.orderId]);

  return (
    <div id="receiptView" className="receipt-card" ref={receiptRef}>
      <div className="receipt-header">
        <h3 className="logo">
          Bean &amp; <span>Bloom</span>
        </h3>
        <p className="receipt-subtitle">Café Order Receipt / Bill</p>
        <p id="receiptOrderId" className="receipt-meta">
          Order ID: {receipt.orderId}
        </p>
        <p id="receiptDate" className="receipt-meta">
          Date: {receipt.date}
        </p>
      </div>

      <div className="receipt-customer">
        <p>
          <strong>Customer:</strong> <span id="receiptName">{receipt.name}</span>
        </p>
        <p>
          <strong>Phone:</strong> <span id="receiptPhone">{receipt.phone}</span>
        </p>
        <p>
          <strong>Order Type:</strong> <span id="receiptOrderType">{receipt.orderType}</span>
        </p>
        <p>
          <strong>Table / Address:</strong> <span id="receiptAddress">{receipt.address}</span>
        </p>
        <p>
          <strong>Payment:</strong> <span id="receiptPayment">{receipt.payment}</span>
        </p>
      </div>

      <table className="receipt-table">
        <thead>
          <tr>
            <th>Item</th>
            <th className="text-center">Qty</th>
            <th className="text-right">Price</th>
            <th className="text-right">Amount</th>
          </tr>
        </thead>
        <tbody id="receiptItemsBody">
          {receipt.items.map((item) => (
            <tr key={item.cartKey || String(item.id)}>
              <td>
                {item.name}
                {item.customSummary && (
                  <>
                    <br />
                    <small style={{ color: 'var(--text)' }}>{item.customSummary}</small>
                  </>
                )}
              </td>
              <td className="text-center">{item.qty}</td>
              <td className="text-right">{formatPrice(item.price)}</td>
              <td className="text-right">{formatPrice(item.price * item.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="receipt-totals">
        <div className="summary-row">
          <span>Subtotal</span>
          <span id="receiptSubtotal">{formatPrice(receipt.subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Service / Delivery Fee</span>
          <span id="receiptDeliveryFee">{formatPrice(receipt.serviceFee)}</span>
        </div>
        <div className="summary-row summary-total">
          <span>Total Bill</span>
          <span id="receiptTotal">{formatPrice(receipt.total)}</span>
        </div>
      </div>

      <div className="receipt-actions">
        <button
          type="button"
          id="printReceiptBtn"
          className="btn btn-secondary"
          onClick={() => window.print()}
        >
          Print Bill
        </button>
        <button
          type="button"
          id="backToCartBtn"
          className="btn btn-outline-primary"
          onClick={onBackToCart}
        >
          Back to Cart
        </button>
        <button
          type="button"
          id="confirmOrderBtn"
          className="btn btn-primary"
          onClick={onConfirmOrder}
        >
          Confirm Order
        </button>
      </div>
    </div>
  );
}

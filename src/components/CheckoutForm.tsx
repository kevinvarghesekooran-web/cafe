'use client';

import { FormEvent, useState } from 'react';
import { CustomerDetails } from '@/lib/types';
import { isValidPhone, sanitizePhone } from '@/lib/validation';

interface CheckoutFormProps {
  onSubmit: (details: CustomerDetails) => void;
  onInvalidPhone: () => void;
}

// Checkout form component (corresponding to temp/index.html #checkoutForm + temp/js/checkout.js + validation.js)
export default function CheckoutForm({ onSubmit, onInvalidPhone }: CheckoutFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState('Pickup / Dine-in');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery / Counter');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedPhone = phone.trim();

    if (!isValidPhone(trimmedPhone)) {
      onInvalidPhone();
      const input = document.getElementById('customerPhone');
      input?.focus();
      return;
    }

    onSubmit({
      name: name.trim(),
      phone: trimmedPhone,
      orderType,
      address: address.trim(),
      payment
    });
  };

  return (
    <form id="checkoutForm" className="checkout-form" onSubmit={handleSubmit}>
      <h4>Customer Details</h4>
      <div className="form-group">
        <label htmlFor="customerName">Full Name</label>
        <input
          type="text"
          id="customerName"
          placeholder="Your name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="customerPhone">Phone Number (10 digits)</label>
        <input
          type="tel"
          id="customerPhone"
          placeholder="10-digit mobile number"
          maxLength={10}
          minLength={10}
          pattern="[0-9]{10}"
          inputMode="numeric"
          title="Please enter exactly 10 digits"
          required
          value={phone}
          onChange={(e) => setPhone(sanitizePhone(e.target.value))}
        />
      </div>
      <div className="form-group">
        <label htmlFor="orderType">Order Type</label>
        <select
          id="orderType"
          value={orderType}
          onChange={(e) => setOrderType(e.target.value)}
        >
          <option value="Pickup / Dine-in">Pickup / Dine-in</option>
          <option value="Home Delivery">Home Delivery</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="deliveryAddress">Table No. or Delivery Address</label>
        <textarea
          id="deliveryAddress"
          rows={2}
          placeholder="Table 4 or full street address"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="paymentMethod">Payment Method</label>
        <select
          id="paymentMethod"
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >
          <option value="Cash on Delivery / Counter">Cash on Delivery / Counter</option>
          <option value="UPI">UPI</option>
          <option value="Credit / Debit Card">Credit / Debit Card</option>
        </select>
      </div>
      <button type="submit" className="btn btn-primary full-width-btn">
        Check Receipt
      </button>
    </form>
  );
}

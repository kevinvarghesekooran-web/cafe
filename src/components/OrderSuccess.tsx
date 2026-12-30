interface OrderSuccessProps {
  onNewOrder: () => void;
}

// Order confirmation state (corresponding to temp/index.html #orderSuccess)
export default function OrderSuccess({ onNewOrder }: OrderSuccessProps) {
  return (
    <div id="orderSuccess" className="order-success">
      <div className="success-icon">&#10003;</div>
      <h3>Order Confirmed!</h3>
      <p>
        Thank you for ordering from Bean &amp; Bloom Café. Your fresh brew and bites are being
        prepared now.
      </p>
      <a href="#menu" id="newOrderBtn" className="btn btn-primary" onClick={onNewOrder}>
        Order More Items
      </a>
    </div>
  );
}

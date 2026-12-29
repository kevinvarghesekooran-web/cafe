// Small reusable formatting and calculation helpers
function formatPrice(amount) {
  return `${APP_CONFIG.currency}${amount}`;
}

function calculateSubtotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function generateOrderId() {
  return APP_CONFIG.orderPrefix + Math.floor(100000 + Math.random() * 900000);
}

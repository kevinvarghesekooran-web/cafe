// localStorage read, write, and clear helpers
function getCart() {
  return JSON.parse(localStorage.getItem(APP_CONFIG.cartStorageKey)) || [];
}

function saveCart(cart) {
  localStorage.setItem(APP_CONFIG.cartStorageKey, JSON.stringify(cart));
  updateCartBadge();
}

function clearCartStorage() {
  localStorage.removeItem(APP_CONFIG.cartStorageKey);
  updateCartBadge();
}

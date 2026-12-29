// Navbar cart item count badge
function updateCartBadge() {
  const badge = document.getElementById('cartCount');
  if (!badge) return;
  const totalItems = getCart().reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalItems;
}

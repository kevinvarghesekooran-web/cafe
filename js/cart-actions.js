// Cart state mutations using unique cartKey (item id + chosen serving options)
function addToCart(item) {
  const cart = getCart();
  const key = item.cartKey || String(item.id);
  const existing = cart.find(c => (c.cartKey || String(c.id)) === key);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, cartKey: key, qty: 1 });
  }

  saveCart(cart);
  renderCart();
  showToast(`${item.name} added to cart!`);
}

function increaseItemQty(key) {
  const cart = getCart();
  const item = cart.find(c => (c.cartKey || String(c.id)) === key);
  if (item) {
    item.qty += 1;
    saveCart(cart);
    renderCart();
  }
}

function decreaseItemQty(key) {
  let cart = getCart();
  const item = cart.find(c => (c.cartKey || String(c.id)) === key);
  if (!item) return;

  if (item.qty > 1) {
    item.qty -= 1;
  } else {
    cart = cart.filter(c => (c.cartKey || String(c.id)) !== key);
  }
  saveCart(cart);
  renderCart();
}

function removeItemFromCart(key) {
  const cart = getCart().filter(c => (c.cartKey || String(c.id)) !== key);
  saveCart(cart);
  renderCart();
}

function initCartEvents() {
  const cartItemsEl = document.getElementById('cartItems');
  if (!cartItemsEl) return;

  cartItemsEl.addEventListener('click', (e) => {
    const key = e.target.dataset.key;
    if (!key) return;

    if (e.target.classList.contains('increase-btn')) {
      increaseItemQty(key);
    } else if (e.target.classList.contains('decrease-btn')) {
      decreaseItemQty(key);
    } else if (e.target.classList.contains('remove-btn')) {
      removeItemFromCart(key);
    }
  });
}

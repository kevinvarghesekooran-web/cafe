// Checkout form submission, print bill, back to cart, and confirm order
function initCheckout() {
  const checkoutForm = document.getElementById('checkoutForm');
  const customerPhoneInput = document.getElementById('customerPhone');
  const printReceiptBtn = document.getElementById('printReceiptBtn');
  const backToCartBtn = document.getElementById('backToCartBtn');
  const confirmOrderBtn = document.getElementById('confirmOrderBtn');
  const newOrderBtn = document.getElementById('newOrderBtn');

  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const phone = customerPhoneInput.value.trim();

      if (!isValidPhone(phone)) {
        showToast('Please enter a valid 10-digit phone number.');
        customerPhoneInput.focus();
        return;
      }

      showReceipt({
        name: document.getElementById('customerName').value.trim(),
        phone,
        orderType: document.getElementById('orderType').value,
        address: document.getElementById('deliveryAddress').value.trim(),
        payment: document.getElementById('paymentMethod').value
      });
    });
  }

  if (printReceiptBtn) {
    printReceiptBtn.addEventListener('click', () => window.print());
  }

  if (backToCartBtn) {
    backToCartBtn.addEventListener('click', () => {
      document.getElementById('receiptView').style.display = 'none';
      document.getElementById('cartLayout').style.display = 'flex';
    });
  }

  if (confirmOrderBtn) {
    confirmOrderBtn.addEventListener('click', () => {
      clearCartStorage();
      document.getElementById('receiptView').style.display = 'none';
      document.getElementById('cartLayout').style.display = 'none';
      document.getElementById('emptyCart').style.display = 'none';
      document.getElementById('orderSuccess').style.display = 'block';
      showToast('Order confirmed!');
    });
  }

  if (newOrderBtn) {
    newOrderBtn.addEventListener('click', () => renderCart());
  }
}

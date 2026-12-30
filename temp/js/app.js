// Entry point: initializes every module on page load
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  updateCartBadge();
  initFilter();
  initSearch();
  initCustomizeModal();
  initMenuEvents();
  initHoverVideo();
  renderMenu();
  initCartEvents();
  initPhoneValidation();
  renderCart();
  initCheckout();
});

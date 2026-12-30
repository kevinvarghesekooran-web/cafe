// Input validation rules (10-digit phone number)
function isValidPhone(phone) {
  return /^\d{10}$/.test(phone);
}

function initPhoneValidation() {
  const customerPhoneInput = document.getElementById('customerPhone');
  if (!customerPhoneInput) return;

  customerPhoneInput.addEventListener('input', () => {
    customerPhoneInput.value = customerPhoneInput.value.replace(/\D/g, '').slice(0, 10);
  });
}

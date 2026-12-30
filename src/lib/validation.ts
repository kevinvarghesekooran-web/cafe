// Input validation rules (corresponding to temp/js/validation.js)
export function isValidPhone(phone: string): boolean {
  return /^\d{10}$/.test(phone);
}

export function sanitizePhone(value: string): string {
  return value.replace(/\D/g, '').slice(0, 10);
}

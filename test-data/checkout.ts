// Data form checkout sintetis (bukan PII asli).
export const checkoutInfo = {
  valid: { firstName: 'Budi', lastName: 'Santoso', postalCode: '12345' },
  postalWithLetters: { firstName: 'Budi', lastName: 'Santoso', postalCode: 'ABC12' },
} as const;

export const checkoutErrors = {
  firstName: 'Error: First Name is required',
  lastName: 'Error: Last Name is required',
  postalCode: 'Error: Postal Code is required',
} as const;

// Produk default untuk precondition cartWithItem (data-test slug SauceDemo).
export const defaultProduct = 'sauce-labs-backpack';

// Teks halaman konfirmasi (diverifikasi lewat Playwright MCP, 2026-12-20).
export const checkoutComplete = {
  title: 'Checkout: Complete!',
  header: 'Thank you for your order!',
} as const;

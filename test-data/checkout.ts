// Data form checkout sintetis (bukan PII asli).
export const checkoutInfo = {
  valid: { firstName: 'Budi', lastName: 'Santoso', postalCode: '12345' },
  postalWithLetters: { firstName: 'Budi', lastName: 'Santoso', postalCode: 'ABC12' },
  // TC-06 / Q2: First Name hanya spasi dianggap KOSONG (keputusan 2026-12-21, lihat testcases.md).
  blankFirstName: { firstName: '   ', lastName: 'Santoso', postalCode: '12345' },
} as const;

export const checkoutErrors = {
  firstName: 'Error: First Name is required',
  lastName: 'Error: Last Name is required',
  postalCode: 'Error: Postal Code is required',
} as const;

// Produk default untuk precondition cartWithItem (data-test slug SauceDemo).
export const defaultProduct = 'sauce-labs-backpack';
// Produk kedua untuk TC-09 (total 2 barang).
export const extraProduct = 'sauce-labs-bike-light';

// Teks halaman konfirmasi (diverifikasi lewat Playwright MCP, 2026-12-20).
export const checkoutComplete = {
  title: 'Checkout: Complete!',
  header: 'Thank you for your order!',
} as const;

/** Data checkout sintetis (bukan data asli). Kartu = nomor uji standar Visa 4111..., tidak pernah ditagih. */
export interface ShippingData {
  fullName: string;
  address1: string;
  city: string;
  zip: string;
  country: string;
}

export interface PaymentData {
  fullName: string;
  cardNumber: string;
  expirationDate: string;
  securityCode: string;
}

export const shipping: ShippingData = {
  fullName: 'Uji Coba',
  address1: 'Jl. Contoh No. 1',
  city: 'Bandung',
  zip: '40111',
  country: 'Indonesia',
};

export const payment: PaymentData = {
  fullName: 'Uji Coba',
  cardNumber: '4111111111111111',
  expirationDate: '03/29',
  securityCode: '123',
};

/** Teks layar konfirmasi (Android: emulator, F2.4; iOS: simulator, F3.5) */
export const checkoutMessages = {
  complete: 'Checkout Complete',
  thankYou: 'Thank you for your order',
  thankYouIOS:
    'Thank you for your order. Your order has been dispatched and will arrive as soon as possible!',
};

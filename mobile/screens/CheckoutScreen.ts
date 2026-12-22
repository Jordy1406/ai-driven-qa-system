import { androidId, isIOS, pick } from './platform';
import type { PaymentData, ShippingData } from '../test-data/checkout';

/**
 * Alur checkout: alamat -> pembayaran -> review -> selesai. Android diverifikasi F2.2.
 * Field form tidak punya accessibility id -> pakai resource-id.
 * iOS (F3.5): hanya layar alamat yang teramati (TextField urut: nama, alamat 1, alamat 2, kota, kode pos,
 * provinsi, negara; tombol "To Payment"). Layar pembayaran/review/selesai iOS BELUM teramati: keyboard
 * simulator Xcode 27 headless tidak bisa ditutup dan menutupi form -> lengkapi di iPhone asli (F3.4).
 */
export class CheckoutScreen {
  private field = (id: string) => $(pick(androidId(id)));

  private iosField = async (index: number, value: string) => {
    const fields = await $$('-ios class chain:**/XCUIElementTypeTextField');
    await fields[index].setValue(value);
  };

  get toPaymentButton() {
    return $(
      pick(
        '~Saves user info for checkout',
        '-ios class chain:**/XCUIElementTypeButton[`name == "To Payment"`]',
      ),
    );
  }

  get reviewOrderButton() {
    return $(pick('~Saves payment info and launches screen to review checkout data'));
  }

  get placeOrderButton() {
    return $(pick('~Completes the process of checkout'));
  }

  get completeHeader() {
    return this.field('completeTV');
  }

  get thankYouText() {
    return this.field('thankYouTV');
  }

  get continueShoppingButton() {
    return $(pick('~Tap to open catalog'));
  }

  async fillShipping(d: ShippingData) {
    if (isIOS()) {
      await this.iosField(0, d.fullName);
      await this.iosField(1, d.address1);
      await this.iosField(3, d.city);
      await this.iosField(4, d.zip);
      await this.iosField(6, d.country);
      await this.toPaymentButton.click();
      return;
    }
    await this.field('fullNameET').waitForDisplayed();
    await this.field('fullNameET').setValue(d.fullName);
    await this.field('address1ET').setValue(d.address1);
    await this.field('cityET').setValue(d.city);
    await this.field('zipET').setValue(d.zip);
    await this.field('countryET').setValue(d.country);
    await this.toPaymentButton.click();
  }

  async fillPayment(d: PaymentData) {
    await this.field('cardNumberET').waitForDisplayed();
    await this.field('nameET').setValue(d.fullName);
    await this.field('cardNumberET').setValue(d.cardNumber);
    await this.field('expirationDateET').setValue(d.expirationDate);
    await this.field('securityCodeET').setValue(d.securityCode);
    await this.reviewOrderButton.click();
  }

  async placeOrder() {
    await this.placeOrderButton.waitForDisplayed();
    await this.placeOrderButton.click();
  }
}

export const checkout = new CheckoutScreen();

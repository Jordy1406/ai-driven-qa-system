import { androidId, iosVisible, isIOS, pick } from './platform';
import type { PaymentData, ShippingData } from '../test-data/checkout';

/**
 * Alur checkout: alamat -> pembayaran -> review -> selesai. Android diverifikasi F2.2.
 * Field form tidak punya accessibility id -> Android pakai resource-id.
 * iOS (F3.5, simulator iPhone 16 Pro iOS 18.4, app 2.4.0): TextField urut per tipe (class chain).
 *   alamat: nama, alamat 1, alamat 2, kota, kode pos, provinsi, negara
 *   pembayaran: nama, nomor kartu, expiry, CVV
 */
export class CheckoutScreen {
  private field = (id: string) => $(pick(androidId(id)));

  private iosButton = (name: string) => `-ios class chain:**/XCUIElementTypeButton[\`name == "${name}"\`]`;

  /**
   * iOS: isi field lalu tutup keyboard software. App tidak menutup keyboard lewat Return/tap kosong, dan
   * `hideKeyboard` gagal; yang berhasil di simulator: satu event Tab keyboard hardware (HID page 0x07, usage 0x2B).
   * `isKeyboardShown()` tetap true setelahnya, jadi yang ditunggu = elemen keyboard tidak tampil.
   */
  private iosField = async (index: number, value: string) => {
    const fields = await $$('-ios class chain:**/XCUIElementTypeTextField');
    await fields[index].setValue(value);
    await driver.execute('mobile: performIoHidEvent', { page: 0x07, usage: 0x2b, durationSeconds: 0.05 });
    await $('-ios class chain:**/XCUIElementTypeKeyboard').waitForDisplayed({ reverse: true });
  };

  get toPaymentButton() {
    return $(pick('~Saves user info for checkout', this.iosButton('To Payment')));
  }

  get reviewOrderButton() {
    return $(
      pick('~Saves payment info and launches screen to review checkout data', this.iosButton('Review Order')),
    );
  }

  get placeOrderButton() {
    return $(pick('~Completes the process of checkout', this.iosButton('Place Order')));
  }

  get completeHeader() {
    // iOS: tanpa id. "Checkout " + kata lain (judul layar form hanya "Checkout"); teks persisnya dicek di spec.
    return $(
      pick(
        androidId('completeTV'),
        iosVisible('type == "XCUIElementTypeStaticText" AND name BEGINSWITH "Checkout "'),
      ),
    );
  }

  get thankYouText() {
    return $(
      pick(
        androidId('thankYouTV'),
        iosVisible('type == "XCUIElementTypeStaticText" AND name BEGINSWITH "Thank you"'),
      ),
    );
  }

  get continueShoppingButton() {
    return $(pick('~Tap to open catalog', '~ContinueShopping'));
  }

  async fillShipping(d: ShippingData) {
    if (isIOS()) {
      await this.toPaymentButton.waitForDisplayed();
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
    if (isIOS()) {
      // Tunggu layar pembayaran dulu, supaya TextField yang terambil bukan milik form alamat
      await this.reviewOrderButton.waitForDisplayed();
      await this.iosField(0, d.fullName);
      await this.iosField(1, d.cardNumber);
      // Field expiry iOS menyisipkan "/" sendiri; mengetik "/" di keyboard angka memotong isinya jadi "03"
      await this.iosField(2, d.expirationDate.replace('/', ''));
      await this.iosField(3, d.securityCode);
      await this.reviewOrderButton.click();
      return;
    }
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

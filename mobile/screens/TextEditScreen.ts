/**
 * Screen Object untuk TextEdit bawaan macOS (Appium Mac2).
 * Locator diverifikasi 2026-12-25 dari page source (macOS 26.6): jendela dokumen baru berjudul
 * "Untitled", area ketik = TextView dengan identifier `First Text View`.
 * Test TIDAK pernah menyimpan file: dokumen ditutup lewat Cmd+W lalu tombol hapus/jangan simpan.
 */
const BUNDLE_ID = 'com.apple.TextEdit';
const COMMAND = 1 << 4; // XCUIKeyModifierCommand (bukan NSEvent 1 << 20)

export class TextEditScreen {
  /**
   * Area ketik dokumen. TextEdit bisa membuka dokumen kosong sendiri saat diluncurkan, jadi
   * `launch()` menutup semua dokumen dulu supaya hanya ada satu TextView setelah `newDocument()`.
   */
  get textView() {
    return $('~First Text View');
  }

  get openTextViews() {
    return $$('~First Text View');
  }

  /** Tombol di sheet "simpan dokumen?" — teksnya beda per versi macOS. */
  get discardButton() {
    return $('-ios predicate string:elementType == 9 AND title IN {"Delete", "Don’t Save", "Don\'t Save"}');
  }

  async launch() {
    await driver.execute('macos: launchApp', { bundleId: BUNDLE_ID });
    await this.closeAllDocuments();
  }

  /** Tutup semua dokumen terbuka tanpa menyimpan (maks 5 jendela, supaya tidak loop tanpa akhir). */
  async closeAllDocuments() {
    for (let i = 0; i < 5 && (await this.openTextViews.length) > 0; i++) {
      await this.closeWithoutSaving();
    }
    await expect(this.openTextViews).toBeElementsArrayOfSize(0);
  }

  async newDocument() {
    await driver.execute('macos: keys', {
      bundleId: BUNDLE_ID,
      keys: [{ key: 'n', modifierFlags: COMMAND }],
    });
    await this.textView.waitForExist({ timeout: 10_000 });
  }

  async type(text: string) {
    await this.textView.click();
    await this.textView.addValue(text);
  }

  async text(): Promise<string> {
    return (await this.textView.getAttribute('value')) ?? '';
  }

  /** Tutup dokumen aktif tanpa menyimpan. */
  async closeWithoutSaving() {
    await driver.execute('macos: keys', {
      bundleId: BUNDLE_ID,
      keys: [{ key: 'w', modifierFlags: COMMAND }],
    });
    if (await this.discardButton.isExisting()) await this.discardButton.click();
  }

  async quit() {
    await driver.execute('macos: terminateApp', { bundleId: BUNDLE_ID });
  }
}

export const textEdit = new TextEditScreen();

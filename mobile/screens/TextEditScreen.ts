/**
 * Screen Object untuk TextEdit bawaan macOS (Appium Mac2).
 * Locator diverifikasi 2026-12-25 dari page source (macOS 26.6): jendela dokumen baru berjudul
 * "Untitled", area ketik = TextView dengan identifier `First Text View`.
 * Test TIDAK pernah menyimpan file: dokumen ditutup lewat Cmd+W lalu tombol hapus/jangan simpan.
 */
const BUNDLE_ID = 'com.apple.TextEdit';
const COMMAND = 1 << 4; // XCUIKeyModifierCommand (bukan NSEvent 1 << 20)

export class TextEditScreen {
  /** true hanya setelah launch() memastikan tidak ada dokumen user yang terbuka. */
  private ownsSession = false;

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

  /**
   * Tombol "Delete"/"Don't Save" di sheet "simpan dokumen?". Pakai identifier `DontSaveButton`
   * (diverifikasi 2026-12-27 dari page source): tidak tergantung bahasa, dan menghindari duplikat
   * tak terlihat berjudul sama di y=-1 yang membuat predicate berbasis title cocok ke 2 elemen.
   */
  get discardButton() {
    return $('~DontSaveButton');
  }

  async launch() {
    this.ownsSession = false;
    // `macos: launchApp` me-restart app yang sedang jalan -> dokumen user yang belum disimpan hilang.
    // Jadi kalau TextEdit sudah terbuka (state > 1 = berjalan), test menolak jalan.
    const state = (await driver.execute('macos: queryAppState', { bundleId: BUNDLE_ID })) as number;
    if (state > 1) {
      throw new Error(
        'TextEdit sedang terbuka. Simpan dokumenmu dan tutup TextEdit dulu; test tidak akan menutupnya paksa.',
      );
    }
    await driver.execute('macos: launchApp', { bundleId: BUNDLE_ID });
    await this.closeAllDocuments();
    this.ownsSession = true;
  }

  /**
   * Tutup semua dokumen KOSONG yang terbuka (maks 5 jendela, supaya tidak loop tanpa akhir).
   * Pengaman data: kalau ada dokumen berisi teks (mis. catatan user yang belum disimpan), test
   * berhenti dengan pesan jelas, BUKAN membuang dokumen itu.
   */
  async closeAllDocuments() {
    for (const view of await this.openTextViews) {
      const value = (await view.getAttribute('value')) ?? '';
      if (value.trim() !== '') {
        throw new Error(
          'TextEdit masih membuka dokumen berisi teks. Simpan atau tutup dokumen itu dulu; test tidak akan membuangnya.',
        );
      }
    }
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
    const before = await this.openTextViews.length;
    // Tidak ada dokumen terbuka (mis. test gagal sebelum newDocument): jangan tambah error kedua yang menutupi penyebab asli.
    if (before === 0) return;
    await driver.execute('macos: keys', {
      bundleId: BUNDLE_ID,
      keys: [{ key: 'w', modifierFlags: COMMAND }],
    });
    // Tunggu salah satu: sheet "simpan?" muncul (dokumen berisi teks) ATAU jendela langsung tertutup (dokumen kosong).
    await driver.waitUntil(
      async () => (await this.discardButton.isExisting()) || (await this.openTextViews.length) < before,
      {
        timeout: 10_000,
        timeoutMsg: 'Dokumen TextEdit tidak tertutup dan sheet "simpan?" tidak muncul setelah Cmd+W',
      },
    );
    if (await this.discardButton.isExisting()) await this.discardButton.click();
    await expect(this.openTextViews).toBeElementsArrayOfSize(before - 1);
  }

  /** Force-quit TextEdit, tapi HANYA kalau launch() sukses; kalau tidak, dokumen user dibiarkan utuh. */
  async quit() {
    if (!this.ownsSession) return;
    await driver.execute('macos: terminateApp', { bundleId: BUNDLE_ID });
    this.ownsSession = false;
  }
}

export const textEdit = new TextEditScreen();

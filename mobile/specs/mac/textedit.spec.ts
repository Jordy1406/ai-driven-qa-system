import { textEdit } from '../../screens/TextEditScreen';

// Teks sintetis (guardrail 8): tidak ada data pribadi, file tidak pernah disimpan.
const SAMPLE_TEXT = 'Halo dari Appium Mac2 - catatan uji 123';

describe('TextEdit macOS', () => {
  before(async () => {
    await textEdit.launch();
  });

  afterEach(async () => {
    await textEdit.closeWithoutSaving();
  });

  after(async () => {
    await textEdit.quit();
  });

  it('dokumen baru: teks yang diketik muncul utuh di dokumen @regression', async () => {
    await textEdit.newDocument();
    await expect(await textEdit.text()).toBe('');
    await textEdit.type(SAMPLE_TEXT);
    await expect(await textEdit.text()).toBe(SAMPLE_TEXT);
  });
});

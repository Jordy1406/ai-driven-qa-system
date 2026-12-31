import { textEdit } from '../../screens/TextEditScreen';
import { textEditData } from '../../test-data/mac';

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
    await textEdit.type(textEditData.sampleText);
    await expect(await textEdit.text()).toBe(textEditData.sampleText);
  });
});

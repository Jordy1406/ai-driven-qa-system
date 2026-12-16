import { Then } from '../fixtures/fixtures';

// Placeholder untuk scenario @clarification @skip. Sengaja GAGAL bila dijalankan
// tanpa @skip, supaya tidak ada test "hijau palsu" sebelum aturan diputuskan manusia.
Then('the expected behaviour is pending clarification', async () => {
  throw new Error('Expected result belum diputuskan: butuh klarifikasi QA/PO (guardrail #6).');
});

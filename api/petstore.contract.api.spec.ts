import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import spec from './contracts/petstore.openapi.json';
import { getWithRetry } from './get-with-retry';

// S-D2 Contract test: response LIVE divalidasi terhadap schema dari spec OpenAPI (snapshot di
// api/contracts/petstore.openapi.json), bukan schema yang ditulis ulang manual.
// Kalau server berubah dan tidak lagi sesuai spec -> test merah = kontrak dilanggar.
// Petstore = server publik: hanya beberapa request, bukan load test.
const BASE = process.env.PETSTORE_BASE_URL || 'https://petstore3.swagger.io/api/v3';

// OpenAPI 3.0 punya keyword tambahan (xml, example) dan format int64: strict & validasi format dimatikan.
const ajv = new Ajv({ strict: false, validateFormats: false, allErrors: true });
ajv.addSchema(spec, 'petstore');
const schemaOf = (path: '/pet/findByStatus' | '/pet/{petId}') =>
  ajv.compile({
    $ref: `petstore#/paths/${path.replace(/\//g, '~1')}/get/responses/200/content/application~1json/schema`,
  });

test.describe('Petstore contract (OpenAPI)', () => {
  // Ruang untuk retry 5xx (dua GET x 3 percobaan); default 30 s tidak cukup.
  test.describe.configure({ timeout: 90_000 });

  test('GET /pet/findByStatus sesuai schema spec', { tag: '@regression' }, async ({ request }) => {
    const res = await getWithRetry(request, `${BASE}/pet/findByStatus`, {
      params: { status: 'available' },
      headers: { Accept: 'application/json' },
    });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.length, 'daftar pet available kosong, kontrak tidak teruji').toBeGreaterThan(0);

    const validate = schemaOf('/pet/findByStatus');
    expect(validate(body), ajv.errorsText(validate.errors)).toBe(true);
  });

  test('GET /pet/{petId} sesuai schema spec', { tag: '@regression' }, async ({ request }) => {
    // petId diambil dari data server, bukan dikarang.
    const list = await getWithRetry(request, `${BASE}/pet/findByStatus`, {
      params: { status: 'available' },
      headers: { Accept: 'application/json' },
    });
    expect(list.status()).toBe(200);
    const [first] = await list.json();
    expect(first?.id, 'tidak ada pet untuk dicek').toBeDefined();

    const res = await getWithRetry(request, `${BASE}/pet/${first.id}`, {
      headers: { Accept: 'application/json' },
    });
    expect(res.status()).toBe(200);
    const validate = schemaOf('/pet/{petId}');
    expect(validate(await res.json()), ajv.errorsText(validate.errors)).toBe(true);
  });
});

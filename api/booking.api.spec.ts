import { z } from 'zod';
import { test, expect, jsonHeaders as json } from './fixtures/booking';
import { bookingBody } from '../test-data/api';

// API fungsional: benar/salahnya response. Performa diurus k6 (perf/).
// Data booking disiapkan fixture `bookingId` (api/fixtures/booking.ts) dan dibersihkan otomatis.
const Booking = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: z.object({ checkin: z.string(), checkout: z.string() }),
});

test.describe('Booking API', () => {
  test('GET booking sesuai schema', { tag: '@smoke' }, async ({ request }) => {
    const list = await request.get('/booking');
    expect(list.ok()).toBeTruthy();
    const ids: { bookingid: number }[] = await list.json();
    expect(ids.length).toBeGreaterThan(0);

    const res = await request.get(`/booking/${ids[0].bookingid}`, { headers: json });
    expect(res.status()).toBe(200);
    const parsed = Booking.safeParse(await res.json());
    expect(parsed.success, parsed.success ? '' : JSON.stringify(parsed.error.issues)).toBe(true);
  });

  test(
    'POST booking lalu GET mengembalikan data yang sama',
    { tag: '@regression' },
    async ({ request, bookingId }) => {
      const got = await request.get(`/booking/${bookingId}`, { headers: json });
      expect(await got.json()).toMatchObject(bookingBody);
    },
  );

  test(
    'PUT dengan token mengganti seluruh data booking',
    { tag: '@regression' },
    async ({ request, bookingId, token }) => {
      const updated = { ...bookingBody, firstname: 'Rina', totalprice: 250, depositpaid: false };

      const res = await request.put(`/booking/${bookingId}`, {
        data: updated,
        headers: { ...json, Cookie: `token=${token}` },
      });
      expect(res.status()).toBe(200);
      const got = await request.get(`/booking/${bookingId}`, { headers: json });
      expect(await got.json()).toMatchObject(updated);
    },
  );

  test(
    'PATCH dengan token hanya mengubah firstname',
    { tag: '@regression' },
    async ({ request, bookingId, token }) => {
      const res = await request.patch(`/booking/${bookingId}`, {
        data: { firstname: 'Budi' },
        headers: { ...json, Cookie: `token=${token}` },
      });
      expect(res.status()).toBe(200);
      const got = await request.get(`/booking/${bookingId}`, { headers: json });
      expect(await got.json()).toMatchObject({ ...bookingBody, firstname: 'Budi' });
    },
  );

  test(
    'DELETE dengan token lalu GET mengembalikan 404',
    { tag: '@regression' },
    async ({ request, bookingId, token }) => {
      const res = await request.delete(`/booking/${bookingId}`, { headers: { Cookie: `token=${token}` } });
      expect(res.status()).toBe(201); // perilaku Restful Booker: DELETE sukses = 201 Created
      const got = await request.get(`/booking/${bookingId}`, { headers: json });
      expect(got.status()).toBe(404);
    },
  );

  test(
    'PUT tanpa token ditolak 403 dan data tidak berubah',
    { tag: '@regression' },
    async ({ request, bookingId }) => {
      const res = await request.put(`/booking/${bookingId}`, {
        data: { ...bookingBody, firstname: 'Hacker' },
        headers: json,
      });
      expect(res.status()).toBe(403);
      const got = await request.get(`/booking/${bookingId}`, { headers: json });
      expect((await got.json()).firstname).toBe(bookingBody.firstname);
    },
  );
});

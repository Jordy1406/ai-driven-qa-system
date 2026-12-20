import { test, expect, type APIRequestContext } from '@playwright/test';
import { z } from 'zod';
import { apiAuth, bookingBody } from '../test-data/api';

// API fungsional: benar/salahnya response. Performa diurus k6 (perf/).
const Booking = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: z.object({ checkin: z.string(), checkout: z.string() }),
});

const json = { Accept: 'application/json', 'Content-Type': 'application/json' };

async function getToken(request: APIRequestContext): Promise<string> {
  const res = await request.post('/auth', { data: apiAuth, headers: json });
  expect(res.status()).toBe(200);
  const { token } = await res.json();
  expect(token, 'POST /auth tidak mengembalikan token').toBeTruthy();
  return token;
}

async function createBooking(request: APIRequestContext): Promise<number> {
  const res = await request.post('/booking', { data: bookingBody, headers: json });
  expect(res.status()).toBe(200);
  return (await res.json()).bookingid;
}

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

  test('POST booking lalu GET mengembalikan data yang sama', { tag: '@regression' }, async ({ request }) => {
    const id = await createBooking(request);
    const got = await request.get(`/booking/${id}`, { headers: json });
    expect(await got.json()).toMatchObject(bookingBody);
  });

  test('PUT dengan token mengganti seluruh data booking', { tag: '@regression' }, async ({ request }) => {
    const id = await createBooking(request);
    const token = await getToken(request);
    const updated = { ...bookingBody, firstname: 'Rina', totalprice: 250, depositpaid: false };

    const res = await request.put(`/booking/${id}`, {
      data: updated,
      headers: { ...json, Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(200);
    const got = await request.get(`/booking/${id}`, { headers: json });
    expect(await got.json()).toMatchObject(updated);
  });

  test('PATCH dengan token hanya mengubah firstname', { tag: '@regression' }, async ({ request }) => {
    const id = await createBooking(request);
    const token = await getToken(request);

    const res = await request.patch(`/booking/${id}`, {
      data: { firstname: 'Budi' },
      headers: { ...json, Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(200);
    const got = await request.get(`/booking/${id}`, { headers: json });
    expect(await got.json()).toMatchObject({ ...bookingBody, firstname: 'Budi' });
  });

  test('DELETE dengan token lalu GET mengembalikan 404', { tag: '@regression' }, async ({ request }) => {
    const id = await createBooking(request);
    const token = await getToken(request);

    const res = await request.delete(`/booking/${id}`, { headers: { Cookie: `token=${token}` } });
    expect(res.status()).toBe(201); // perilaku Restful Booker: DELETE sukses = 201 Created
    const got = await request.get(`/booking/${id}`, { headers: json });
    expect(got.status()).toBe(404);
  });

  test('PUT tanpa token ditolak 403 dan data tidak berubah', { tag: '@regression' }, async ({ request }) => {
    const id = await createBooking(request);

    const res = await request.put(`/booking/${id}`, {
      data: { ...bookingBody, firstname: 'Hacker' },
      headers: json,
    });
    expect(res.status()).toBe(403);
    const got = await request.get(`/booking/${id}`, { headers: json });
    expect((await got.json()).firstname).toBe(bookingBody.firstname);
  });
});

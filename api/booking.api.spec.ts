import { test, expect } from '@playwright/test';
import { z } from 'zod';

// API fungsional: benar/salahnya response. Performa diurus k6 (projects/api).
const Booking = z.object({
  firstname: z.string(),
  lastname: z.string(),
  totalprice: z.number(),
  depositpaid: z.boolean(),
  bookingdates: z.object({ checkin: z.string(), checkout: z.string() }),
});

const json = { Accept: 'application/json', 'Content-Type': 'application/json' };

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
    const body = {
      firstname: 'Uno',
      lastname: 'QA',
      totalprice: 100,
      depositpaid: true,
      bookingdates: { checkin: '2027-01-17', checkout: '2027-01-18' },
    };
    const created = await request.post('/booking', { data: body, headers: json });
    expect(created.status()).toBe(200);
    const { bookingid } = await created.json();

    const got = await request.get(`/booking/${bookingid}`, { headers: json });
    expect(await got.json()).toMatchObject(body);
  });
});

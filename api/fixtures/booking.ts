import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { apiAuth, bookingBody } from '../../test-data/api';

// S-D5 Test data factory: data dibuat lewat API sebelum test dan DIHAPUS sesudahnya,
// supaya test tidak bergantung data lama dan tidak menumpuk sampah di server demo.
export const jsonHeaders = { Accept: 'application/json', 'Content-Type': 'application/json' };

export async function getToken(request: APIRequestContext): Promise<string> {
  const res = await request.post('/auth', { data: apiAuth, headers: jsonHeaders });
  expect(res.status()).toBe(200);
  const { token } = await res.json();
  expect(token, 'POST /auth tidak mengembalikan token').toBeTruthy();
  return token;
}

export async function createBooking(request: APIRequestContext, body = bookingBody): Promise<number> {
  const res = await request.post('/booking', { data: body, headers: jsonHeaders });
  expect(res.status()).toBe(200);
  return (await res.json()).bookingid;
}

type BookingFixtures = {
  /** Token admin demo (dari test-data/api.ts / env). */
  token: string;
  /** ID booking baru milik test ini; otomatis dihapus setelah test selesai. */
  bookingId: number;
};

export const test = base.extend<BookingFixtures>({
  token: async ({ request }, use) => {
    await use(await getToken(request));
  },
  bookingId: async ({ request, token }, use) => {
    const id = await createBooking(request);
    await use(id);
    // Teardown: 201 = terhapus, 405 = sudah dihapus oleh test itu sendiri (perilaku Restful Booker).
    const res = await request.delete(`/booking/${id}`, { headers: { Cookie: `token=${token}` } });
    expect([201, 405], `cleanup booking ${id} gagal: ${res.status()}`).toContain(res.status());
  },
});

export { expect };

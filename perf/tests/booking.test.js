import { check, group, sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { pickProfile } from '../config/profiles.js';
import { post, get } from '../lib/client.js';

const PROFILE = __ENV.PROFILE || 'smoke';
const guests = new SharedArray('guests', () => JSON.parse(open('../data/users.json')));

export const options = {
  ...pickProfile(PROFILE),
  thresholds: {
    http_req_failed: ['rate<0.01'], // error < 1%
    // 95% request < 800 ms; server publik yang jauh boleh dilonggarkan: -e P95=1500
    http_req_duration: [`p(95)<${__ENV.P95 || 800}`],
    checks: ['rate>0.99'],
  },
};

export default function () {
  group('auth', () => {
    // Kredensial demo publik bawaan Restful Booker. Untuk API sendiri pakai -e API_USER / -e API_PASSWORD.
    const res = post('/auth', {
      username: __ENV.API_USER || 'admin',
      password: __ENV.API_PASSWORD || 'password123',
    });
    check(res, {
      'auth 200': (r) => r.status === 200,
      'dapat token': (r) => !!r.json('token'),
    });
  });

  group('buat & ambil booking', () => {
    const guest = guests[(__VU + __ITER) % guests.length];
    const body = {
      ...guest,
      depositpaid: true,
      bookingdates: { checkin: '2027-01-17', checkout: '2027-01-18' },
    };
    const created = post('/booking', body);
    check(created, { 'create 200': (r) => r.status === 200 });

    const id = created.json('bookingid');
    const got = get(`/booking/${id}`);
    check(got, {
      'get 200': (r) => r.status === 200,
      'nama cocok': (r) => r.json('firstname') === guest.firstname,
    });
  });

  sleep(1);
}

import { check, group, sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { pickProfile } from '../config/profiles.js';
import { post, get, put, patch, del } from '../lib/client.js';

const PROFILE = __ENV.PROFILE || 'smoke';
const guests = new SharedArray('guests', () => JSON.parse(open('../data/users.json')));

export const options = {
  ...pickProfile(PROFILE),
  thresholds: {
    http_req_failed: ['rate<0.01'], // error < 1%
    // Default 800 ms untuk server sendiri/staging. Server publik (Restful Booker): 1500 ms lewat -e P95=1500
    // (keputusan user 2026-12-20, PLAYBOOK A1; npm run test:api sudah memakainya).
    http_req_duration: [`p(95)<${__ENV.P95 || 800}`],
    checks: ['rate>0.99'],
  },
};

export default function () {
  let token;
  let id;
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
    token = res.json('token');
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

    id = created.json('bookingid');
    const got = get(`/booking/${id}`);
    check(got, {
      'get 200': (r) => r.status === 200,
      'nama cocok': (r) => r.json('firstname') === guest.firstname,
    });
  });

  group('ubah & hapus booking', () => {
    if (!token || !id) return; // auth/create gagal: check di atas sudah merah

    const updated = put(
      `/booking/${id}`,
      { ...guests[0], depositpaid: false, bookingdates: { checkin: '2027-01-17', checkout: '2027-01-19' } },
      token,
    );
    check(updated, { 'put 200': (r) => r.status === 200 });

    const patched = patch(`/booking/${id}`, { firstname: 'Patched' }, token);
    check(patched, {
      'patch 200': (r) => r.status === 200,
      'patch mengubah nama': (r) => r.json('firstname') === 'Patched',
    });

    const removed = del(`/booking/${id}`, token);
    check(removed, { 'delete 201': (r) => r.status === 201 }); // perilaku Restful Booker

    // 404 di sini memang diharapkan: jangan dihitung http_req_failed
    const gone = get(`/booking/${id}`, {}, { expectedStatuses: [404] });
    check(gone, { 'setelah delete 404': (r) => r.status === 404 });
  });

  sleep(1);
}

// A5: dibuat dari potongan OpenAPI Swagger Petstore v3 (GET /pet/findByStatus, GET /pet/{petId}).
// Server publik: HANYA PROFILE=smoke. Jangan load/stress ke sini.
import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { pickProfile } from '../config/profiles.js';

// lib/client.js memakai BASE_URL Restful Booker sebagai default, jadi script ini punya base sendiri.
const BASE_URL = __ENV.BASE_URL || 'https://petstore3.swagger.io/api/v3';
const PROFILE = __ENV.PROFILE || 'smoke';
if (PROFILE !== 'smoke')
  throw new Error('Petstore adalah server publik: hanya PROFILE=smoke yang diizinkan.');

// Nilai enum `status` diambil dari spec (components.schemas.Pet.properties.status).
const STATUSES = ['available', 'pending', 'sold'];
const json = { headers: { Accept: 'application/json' } };

export const options = {
  ...pickProfile(PROFILE),
  thresholds: {
    http_req_failed: ['rate<0.01'],
    // BUKAN SLA Petstore (spec tidak menyebut angka). 1500 ms = batas smoke server publik
    // (keputusan user 2026-12-20, PLAYBOOK A1). Ubah lewat -e P95=...
    http_req_duration: [`p(95)<${__ENV.P95 || 1500}`],
    checks: ['rate>0.99'],
  },
};

export default function () {
  let petId;

  group('GET /pet/findByStatus', () => {
    const status = STATUSES[__ITER % STATUSES.length];
    const res = http.get(`${BASE_URL}/pet/findByStatus?status=${status}`, {
      ...json,
      tags: { name: 'GET /pet/findByStatus' },
    });
    const pets = res.status === 200 ? res.json() : [];
    check(res, {
      'findByStatus 200': (r) => r.status === 200,
      'hasil berupa array': () => Array.isArray(pets),
      // field wajib Pet menurut spec: name, photoUrls
      'tiap pet punya name & photoUrls': () =>
        pets.every((p) => typeof p.name === 'string' && Array.isArray(p.photoUrls)),
      'status sesuai filter': () => pets.every((p) => p.status === status),
    });
    if (pets.length > 0) petId = pets[0].id;
  });

  group('GET /pet/{petId}', () => {
    if (petId === undefined) return; // daftar kosong: tidak ada id untuk dicek
    const res = http.get(`${BASE_URL}/pet/${petId}`, { ...json, tags: { name: 'GET /pet/{petId}' } });
    check(res, {
      'getPetById 200': (r) => r.status === 200,
      'id cocok': (r) => r.json('id') === petId,
    });
  });

  sleep(1);
}

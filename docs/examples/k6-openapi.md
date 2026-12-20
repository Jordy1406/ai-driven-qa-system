# A5 — Script k6 dari spesifikasi OpenAPI (Swagger Petstore v3)

> Draf AI (Claude, alur `/k6` + `prompts/04-openapi-to-k6.md`), menunggu review QA. Confidence: **tinggi** untuk endpoint/field (dicocokkan ke spec), **rendah** untuk angka threshold (bukan SLA, lihat bagian Review).

## 1. Input: potongan spec (bukan seluruh spec, hemat token)
Sumber: `https://petstore3.swagger.io/api/v3/openapi.json`, diambil dengan `curl` + `jq` hanya 2 path:

| Path | Parameter | Response di spec |
| --- | --- | --- |
| `GET /pet/findByStatus` | `status` (query, wajib, enum `available` / `pending` / `sold`, default `available`) | 200, 400, default |
| `GET /pet/{petId}` | `petId` (path, wajib, integer int64) | 200, 400, 404, default |

Schema `Pet`: required `name`, `photoUrls`; properti `id`, `name`, `category`, `photoUrls`, `tags`, `status` (enum sama dengan di atas). `servers[0].url` = `/api/v3` (relatif), jadi base URL lengkap = `https://petstore3.swagger.io/api/v3`.

## 2. Output: script
`perf/tests/petstore.test.js` (path roadmap `projects/api/tests/` → `perf/tests/`, lihat Peta path di `docs/GAP.md`).
- Satu `group` per endpoint. `petId` diambil dari hasil `findByStatus`, bukan id karangan.
- Check: status 200, hasil array, field wajib `name` + `photoUrls`, `status` sesuai filter, `id` cocok.
- Pengaman: script menolak `PROFILE` selain `smoke` (server publik).
- Jalankan: `k6 run perf/tests/petstore.test.js` (default smoke, 1 VU, 30 detik).

## 3. Hasil run (2026-12-20, dari Mac lokal)
| Run | Check | http_req_failed | p95 | Threshold |
| --- | --- | --- | --- | --- |
| 1 | 102/102 ✓ | 0% (0/34) | 858.69 ms | ✗ p95 < 800 |
| 2 | 114/114 ✓ | 0% (0/38) | 313.57 ms | ✓ semua |
| Mutasi (`status=sold` dikunci, filter tidak diikuti) | 101/114 — `✗ status sesuai filter` | 0% | — | ✗ checks > 0.99 |

Mutasi membuktikan check `status sesuai filter` benar-benar bisa merah; file dikembalikan setelahnya.

## 4. Review
- **Endpoint/field karangan?** Tidak. Semua path, parameter, enum dan field ada di potongan spec di atas.
- **Pakai `lib/client.js`?** Tidak, menyimpang dari template: `client.js` memakai `BASE_URL` Restful Booker sebagai default, jadi script ini pakai `http.get` langsung dengan base sendiri. Kalau nanti ada >1 API, opsi rapi: ubah `client.js` jadi `makeClient(baseUrl)` (perubahan file, perlu persetujuan).
- **Threshold masuk akal?** p95 800 ms **bukan SLA Petstore** (spec tidak menyebut angka) — hanya disamakan dengan batas smoke `booking.test.js` dari roadmap. Run 1 jebol karena lonjakan latensi server publik (max 1.21 s), run 2 jauh di bawah. Angka final = keputusan QA (guardrail #4); bisa diubah per run dengan `-e P95=...`.
- **Respons 400/404 di spec** belum diuji (smoke fokus jalur sukses). Kandidat test fungsional (Playwright project `api`), bukan k6.
- **Data publik berubah-ubah**: pet bisa dihapus orang lain di antara 2 request → `getPetById` bisa 404 sesekali. Belum terjadi di 2 run; kalau muncul, itu kategori Data (skill triage), bukan bug.

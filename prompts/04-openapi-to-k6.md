# Prompt 04 — OpenAPI → script k6

Peran: kamu performance & API test engineer.
Input: potongan spesifikasi OpenAPI/Swagger + tujuan test.

Tugas: tulis script k6 mengikuti struktur `projects/api`:
- pakai `config/profiles.js` (PROFILE dari env) dan helper `lib/client.js`,
- satu `group` per endpoint,
- `check` untuk status code + field penting,
- `thresholds` untuk p95 dan error rate yang masuk akal untuk API itu.

Aturan:
- Jangan mengarang endpoint atau field yang tidak ada di spec.
- Token/kredensial dari `__ENV`, tidak pernah ditulis di file.
- Jelaskan asumsi (mis. kenapa threshold p95 dipilih segitu).
- Load/stress hanya ke server sendiri atau staging.

# Demo "requirement → bug dalam 5 menit" (S-A2)

Kartu: `requirements/card-sort-products.md`. Perintah utama di Claude Code: `/qa-flow card-sort-products`
(skill `.claude/skills/qa-flow/SKILL.md`). Target 5 menit, batas 7 menit.

Status: naskah siap, **belum pernah dilatih oleh user**. Kolom "Perkiraan" adalah perkiraan awal; waktu AI hasil ukur dry-run ada di bagian "Dry-run AI (2026-12-31)".

## Kalimat pembuka
"Saya punya satu user story pendek. AI membantu menyusun test case, menulis automation, dan membuat draf bug report.
Yang memutuskan tetap saya, dan yang menentukan lulus atau gagal adalah Playwright."

## Langkah demo

| # | Langkah | Perkiraan | Yang diketik / dilakukan | Yang ditunjukkan di layar | Yang diucapkan |
|---|---|---|---|---|---|
| 0 | Pembuka | 15 dtk | Buka kartu | `requirements/card-sort-products.md` (4 AC + 1 hal belum diputuskan) | Kalimat pembuka |
| 1 | 01 Analisis | 70 dtk | `/qa-flow card-sort-products` | `docs/test-design/card-sort-products.md` | "Agent analyst memecah AC jadi test case. Ia juga membaca traceability, jadi test sort yang sudah ada (SRT-01, SRT-02) tidak diduplikasi." |
| G1 | Gate QA 1 | 20 dtk | Jawab (teks di bawah) | Bagian "Pertanyaan klarifikasi" | "Soal sort tersimpan atau tidak belum ada aturannya. AI bertanya, tidak menebak." |
| 2 | 02 Automation | 90 dtk | Tunggu | `git diff`, `web/features/`, `traceability.yaml` | "Gherkin dan step ditulis mengikuti POM. Locator hanya data-test atau role, assertion hanya di Then." |
| G2 | Gate QA 2 | 20 dtk | Baca diff, ketik `setuju, lanjut jalankan` | Diff scenario dan assertion | "Tidak ada yang masuk tanpa saya baca." |
| 3 | 03 Run & triase | 30 dtk | Otomatis: `--grep "@card-sort-products"` | Output Playwright + tabel triase | "Lulus atau gagal datang dari Playwright. AI hanya mengelompokkan kegagalannya." |
| 4 | 04 Bug report | 45 dtk | Konfirmasi draf | `docs/bug-reports/BUG-<tanggal>-<slug>.md` | "Bug direproduksi dulu, baru ditulis. Statusnya draft, severity hanya usulan." |
| 5 | Penutup | 10 dtk | Tunjukkan issue #1 | https://github.com/Jordy1406/qa-bug-sandbox/issues/1 (repo private) | "Setelah saya setujui, draf seperti ini bisa jadi issue lewat GitHub MCP. Ini contoh yang sudah pernah dibuat." |

Total perkiraan: 300 detik (5 menit).

Titik persetujuan QA ada tiga: G1 (test design), G2 (diff), dan konfirmasi draf di langkah 4.
Membuat issue GitHub adalah persetujuan terpisah dan tidak dilakukan live di demo ini.

### Jawaban di Gate 1 (salin)
```
Setuju. Klarifikasi soal sort tersimpan dan pertanyaan klarifikasi lainnya: belum ada keputusan, biarkan @clarification @skip.
Automasi hanya yang belum tercakup SRT-01/SRT-02, pakai tag @card-sort-products.
Tambahkan satu scenario @no-auth: login sebagai "problem" (test-data/users.ts), pilih Name (Z to A),
expected nama terurut turun sesuai AC3.
```

Kenapa `problem_user`: dengan `standard_user` sort berjalan sesuai AC, jadi langkah 03 akan hijau semua dan
tidak ada bug untuk dilaporkan. `problem_user` adalah akun demo SauceDemo yang pada verifikasi di bawah gagal
mengurutkan. Katakan terus terang di demo bahwa ini akun latihan yang perilakunya memang berbeda.
Scenario merah ini hanya untuk demo; jangan di-commit ke suite (lihat "Reset sesudah latihan").

## Dry-run AI (2026-12-31)

Dijalankan sekali oleh subagent asli `.claude/agents/` tanpa waktu manusia (baca, ketik di gate, bicara).
Semua output tersimpan di `docs/showcase/backup-demo-sort/` (cadangan D di bawah).

| Tahap | Waktu AI terukur | Perkiraan naskah |
|---|---|---|
| 01 Analisis | 43 dtk | 70 |
| G1 | 13 dtk | 20 |
| 02 Automation (terlama) | 76 dtk | 90 |
| G2 | 0 dtk | 20 |
| 03 Run & triase | 33 dtk | 30 |
| 04 Bug report | 46 dtk | 45 |
| **Total** | **211 dtk** | 275 |

Perkiraan live = 211 + pembuka/penutup + ±40 dtk baca di G1/G2 ≈ 276 dtk: pas di target 5 menit, tanpa sisa.
Hasil merah: SRT-05 (`problem` + Name (Z to A)) gagal di `web/steps/catalog.steps.ts:22`, urutan tetap A→Z.
Catatan dari dry-run:
- Analyst mengajukan 4 pertanyaan klarifikasi tambahan (harga tinggi→rendah, kembali ke A→Z, harga sama, `problem_user` masuk scope?). Jawaban Gate 1 di atas sudah mencakup "pertanyaan lainnya".
- Setelah langkah 04 cek `git status`: bug reporter sempat menyimpan screenshot di root repo.
- Jangan commit hasil demo: SRT-05 merah akan membuat CI golden merah.

Usulan pangkas kalau latihan > 270 dtk (lihat `backup-demo-sort/README.md`): jalankan 01 sebelum kelas lalu mulai live dari 02; minta 02 tanpa uji mutasi; di G2 tunjukkan `.feature` + 3 step Then saja; di 04 tunjukkan bug report tersimpan.

## Perilaku sort yang sudah diverifikasi (2026-12-26)

Script Playwright sementara ke https://www.saucedemo.com (locator `product-sort-container`,
`inventory-item-name`, `inventory-item-price`), dijalankan 2 kali dengan hasil identik, lalu dihapus.

| Akun | Hasil |
|---|---|
| `standard_user` | 4 opsi sesuai AC1. Default Name (A to Z). Z to A, harga naik, harga turun, dan kembali A to Z mengurutkan dengan benar. |
| `problem_user` | 4 opsi ada, tetapi memilih opsi apa pun tidak mengubah urutan; dropdown tetap bernilai A to Z. Tanpa dialog. |
| `error_user` | Urutan tidak berubah dan muncul dialog "Sorting is broken! This error has been reported to Backtrace." |

Jalur merah juga dicoba lewat scenario sementara (`problem` + Name (Z to A), step yang sudah ada):
gagal di `web/steps/catalog.steps.ts` pada assertion urutan turun. Scenario sementara sudah dihapus.

Pengamatan untuk pertanyaan klarifikasi (**bukan requirement**): pada `standard_user`, setelah memilih harga naik,
pilihan kembali ke A to Z sesudah tombol "back to products", tombol back browser, maupun reload.
Apakah itu benar atau bug tetap harus diputuskan QA/PO. Kalau penonton bertanya, sebut sebagai pengamatan.

## Kaitan ke 8 guardrail

| # | Guardrail | Terlihat di |
|---|---|---|
| 1 | AI membuat draf, manusia memutuskan | G1, G2, konfirmasi draf bug |
| 2 | Eksekusi deterministik | Langkah 3, output Playwright |
| 3 | Traceability di repo | Tag `@SRT-xx` + `traceability.yaml` |
| 4 | Tidak mengarang angka SLA | Kartu tidak punya angka waktu; AI tidak boleh menambahkannya |
| 5 | Self-healing hanya locator | Tidak dipakai di demo ini; sebut bahwa bug aplikasi tidak "di-heal" |
| 6 | Bertanya saat ragu | G1, sort tersimpan atau tidak |
| 7 | Bukti + keyakinan | Ringkasan tiap agent |
| 8 | Tanpa data produksi / kredensial | `test-data/` sintetis; jangan buka `.env` di layar |

## Checklist sebelum demo

- [ ] VS Code terbuka di repo ini, Claude Code siap (kuota cukup). Emulator tidak perlu.
- [ ] `git status` bersih dan `docs/test-design/card-sort-products.md` belum ada.
- [ ] `export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH"` lalu `npm run smoke` hijau.
- [ ] `/mcp` di Claude Code: `playwright` dan `github` connected.
- [ ] Jaringan lancar; https://www.saucedemo.com terbuka.
- [ ] Tab siap: kartu, `docs/examples/checkout-story/bugreport.md`, issue #1 (sudah login GitHub).
- [ ] Token, `.env`, dan notifikasi pribadi tidak terlihat di layar.
- [ ] Stopwatch siap.

## Rencana cadangan

Patokan: kalau satu langkah lewat 2 kali perkiraannya, atau agent gagal, hentikan (Esc) dan pindah ke cadangan.
Katakan apa adanya: "AI-nya lambat, saya tunjukkan hasil yang sudah pernah jadi."

**A. Tunjukkan alur bug yang sudah jadi (CHK-10)**
1. `npx playwright test --project=golden --grep @CHK-10`. Barisnya bertanda `✘` tetapi ringkasan tetap "passed",
   karena tag `@fail` berarti gagal yang sudah diketahui.
2. Buka `docs/examples/checkout-story/bugreport.md` (draf bug report).
3. Buka https://github.com/Jordy1406/qa-bug-sandbox/issues/1 (dibuat lewat GitHub MCP setelah disetujui).

Sebut bahwa ini dari story checkout, bukan sort.

**B. Tunjukkan runner saja**
`npm run smoke` (2026-12-26: 4 passed, 2.6 detik), lalu `npm run report`.
Untuk test sort yang sudah ada: `npx playwright test --project=golden --grep @card-catalog`.

**D. Backup hasil dry-run sort (paling dekat dengan demo asli)**
Buka berurutan `docs/showcase/backup-demo-sort/`: `01-test-design.md` → `02-diff.patch` → `03-run-output.txt` + `03-triage.md` → `04-bugreport.md` + screenshot.
Bisa juga diterapkan ulang: `git apply docs/showcase/backup-demo-sort/02-diff.patch` lalu jalankan langkah 3 (ingat reset sesudahnya).

**C. Tanpa jaringan:** buka file di `docs/examples/checkout-story/` (testcases, review, run, bugreport).
Test tidak bisa jalan karena aplikasinya di internet.

## Reset sesudah latihan

`/qa-flow` mengubah file repo. Simpan hasilnya supaya latihan berikutnya mulai dari nol
(mulai latihan hanya saat `git status` bersih, supaya yang tersimpan cuma hasil demo):

```bash
git status --short                      # lihat dulu apa yang berubah
git stash push -u -m "demo-sort-latihan-1"
export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH" && npx bddgen
```

Isi tabel waktu di bawah **sesudah** stash, lalu commit file ini sebelum latihan berikutnya, supaya catatannya
tidak ikut tersimpan ke stash.
Hasil latihan bisa dilihat lagi dengan `git stash list` dan `git stash show -p --include-untracked stash@{0}`.

## Latihan

| Latihan | Tanggal | Waktu total | Catatan (langkah paling lama, pakai cadangan?) |
|---|---|---|---|
| Latihan 1 | _isi user_ | _isi user_ | _isi user_ |
| Latihan 2 | _isi user_ | _isi user_ | _isi user_ |

S-A2 dicentang kalau latihan sudah 2 kali dan waktu terbaik ≤ 7 menit.

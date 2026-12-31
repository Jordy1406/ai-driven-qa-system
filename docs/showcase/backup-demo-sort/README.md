# Backup demo "requirement → bug dalam 5 menit" (card-sort-products)

Hasil **satu dry-run** alur `/qa-flow card-sort-products` tanggal **2026-12-31**, dipakai sebagai cadangan
kalau demo live lambat (lihat `docs/showcase/demo-alur-ai.md`, bagian Rencana cadangan).
Setelah dry-run, repo dikembalikan ke kondisi awal; yang tersisa hanya folder ini.

> Catatan waktu: ini **perkiraan yang dijalankan AI** (orkestrator + subagent `.claude/agents/`), **tanpa waktu
> manusia membaca, mengetik jawaban gate, atau bicara ke penonton**. G1 dan G2 di sini hanya jeda orkestrasi.
> Waktu latihan sebenarnya diukur user dengan stopwatch dan dicatat di tabel "Latihan" di `demo-alur-ai.md`.

## Waktu per langkah (detik, dari `date +%s`)

| Langkah | Agent | Terukur | Perkiraan naskah |
|---|---|---|---|
| 01 Analisis | qa-requirement-analyst | 43 | 70 |
| G1 Gate QA 1 | (jawaban disalin dari naskah) | 13 | 20 |
| 02 Automation | qa-automation-engineer (termasuk cek locator via MCP, run, uji mutasi) | 76 | 90 |
| G2 Gate QA 2 | ("setuju, lanjut jalankan") | 0 | 20 |
| 03 Run & triase | qa-test-runner | 33 | 30 |
| 04 Bug report | qa-bug-reporter (reproduksi 1x via MCP) | 46 | 45 |
| **Total** | | **211** | 275 (tanpa pembuka/penutup) |

- Langkah paling lama: **02 Automation (76 dtk)**.
- Total 211 dtk **tidak melewati 270 dtk (4,5 menit)**. Tapi waktu baca manusia di G1/G2 (diff ±250 baris)
  dan narasi belum masuk; tambahkan pembuka (15) + penutup (10) + baca G1/G2 (±40) → perkiraan live ±276 dtk,
  pas di batas 5 menit, jadi tidak ada ruang untuk agent yang lambat.

### Usulan pemangkasan (kalau latihan user > 270 dtk)
1. **Pre-run 01 sebelum kelas**: tunjukkan `01-test-design.md` lalu mulai live dari `/qa-flow card-sort-products --from 02` (hemat ±45–70 dtk).
2. **02 dipersingkat**: di prompt Gate 1 minta agent *tidak* menjalankan uji mutasi/run penuh (run tetap di 03),
   atau tunjukkan `02-diff.patch` yang sudah jadi saat G2 alih-alih membaca diff live.
3. **G2**: tunjukkan hanya `web/features/sort-products.feature` + 3 step Then (bukan seluruh diff).
4. **04**: lewati reproduksi MCP live; tunjukkan `04-bugreport.md` + screenshot (hemat ±30 dtk), sebut bahwa reproduksi sudah dilakukan.

## Isi folder
| File | Isi |
|---|---|
| `01-test-design.md` | Output langkah 01 (`docs/test-design/card-sort-products.md`): SRT-01/02 covered, SRT-03/04/05 proposed, SRT-06..09 needs-clarification + 5 pertanyaan klarifikasi |
| `02-diff.patch` | Semua perubahan langkah 01–04 (`git add -N` + `git diff`): `web/features/sort-products.feature` (baru), `web/pages/InventoryPage.ts` (locator `getByRole('option')`), `web/steps/catalog.steps.ts` (3 step Then), `traceability.yaml`, test design, bug report. Terapkan ulang: `git apply docs/showcase/backup-demo-sort/02-diff.patch` |
| `03-run-output.txt` | Output lengkap Playwright: 1 failed, 4 skipped, 3 passed (2.6s) |
| `03-triage.md` | Tabel triase: SRT-05 = PRODUCT_BUG (kandidat) |
| `04-bugreport.md` | Draf bug report `BUG-2026-12-31-problem-user-sort-z-a.md` (status draft, severity usulan major). Tidak ada issue GitHub dibuat |
| `04-bugreport-screenshot.png` | Screenshot reproduksi manual (di bug report dirujuk sebagai `docs/bug-reports/BUG-2026-12-31-problem-user-sort-z-a.png`) |

## Jalur merah
SRT-05 (`@no-auth`, `problem` + Name (Z to A)) gagal di `web/steps/catalog.steps.ts:22`
(`expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)))`): urutan tetap A→Z dan dropdown tetap
"Name (A to Z)". Sama dengan verifikasi 2026-12-26.

## Catatan dari dry-run (untuk naskah)
- Analyst menambah 4 pertanyaan klarifikasi selain "sort tersimpan" (SRT-06 harga turun, SRT-07 kembali A→Z,
  SRT-08 harga sama, cakupan `problem_user`). Jawaban Gate 1 di naskah hanya membahas sort tersimpan; saat dry-run
  semua yang belum dijawab dijadikan `@clarification @skip`. Pertimbangkan menambah satu kalimat itu ke jawaban G1.
- Agent 02 menambah `@regression` di level feature, jadi SRT-05 ikut masuk golden CI kalau ter-commit. Scenario ini
  memang hanya untuk demo: jangan di-commit.
- Bug reporter sempat menyimpan screenshot ke root repo (`BUG-...png`), di luar `docs/bug-reports/`. Cek `git status`
  sesudah langkah 04 saat demo live.
- Pengamatan sampingan (belum diverifikasi): gambar produk `problem_user` semuanya sama.

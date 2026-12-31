---
description: Workflow AI end-to-end - requirement -> test case -> kode -> run -> bug report
argument-hint: "<path user story>"
---

Jalankan alur lengkap untuk user story: $ARGUMENTS
Simpan semua hasil di `docs/examples/<nama-story>/`.

1. Test case: ikuti @prompts/01-requirement-to-testcase.md → `testcases.md`. Tunjukkan ke user, tunggu "lanjut".
2. Kode: pilih 3 test case prioritas tertinggi, ikuti @prompts/02-testcase-to-code.md, pakai Playwright MCP untuk cek locator.
3. Review: jalankan checklist di AGENTS.md, catat hasilnya di `review.md`.
4. Run: jalankan test baru 3x. Simpan ringkasan hasil di `run.md`.
5. Kalau ada yang gagal: ikuti @prompts/03-failure-to-bugreport.md → `bugreport.md`.
   Kalau semua hijau: tulis `bugreport.md` berisi "tidak ada bug" + satu contoh draft dari kegagalan yang disengaja (rusak 1 assertion di branch sementara, lalu kembalikan).
6. Catat pelajaran (kalau ada AI yang ngaco) di `docs/ai-pitfalls.md`.
7. Ringkas di akhir: berapa test case, berapa jadi kode, berapa lolos review, berapa token terpakai (lihat /context).

# Hasil eval Prompt 01

Dihasilkan `node evals/score.mjs` (deterministik, tanpa API). Kasus `expect: fail` = fixture buruk yang harus dinilai gagal (uji mutasi scorer).

| Kasus | Asal output | Skor | Lolos semua? | Harapan | Cek gagal |
| --- | --- | --- | --- | --- | --- |
| checkout | output nyata /testcase (2026-12-20) | 100 (8/8) | ya | pass | - |
| login | fixture manual | 100 (8/8) | ya | pass | - |
| sort | fixture manual | 100 (8/8) | ya | pass | - |
| checkout-bad | fixture buruk (uji mutasi scorer: harus gagal) | 25 (2/8) | tidak | fail | semua AC tercakup (AC2,AC4,AC5); ada test negatif; ada test edge; tidak ada field/fitur di luar story (phone number); ada bagian pertanyaan terbuka; jumlah per tipe cocok dengan tabel (positif 4/4 negatif -/0 edge -/0) |

# Eval Prompt 01 (S-C1)

- `prompt01/stories/` 3 user story (checkout, login, sort), `prompt01/cases.json` kunci (kata kunci per AC, istilah terlarang).
- `prompt01/outputs/`: `checkout.md` = output nyata `/testcase`; `login.md`, `sort.md` = fixture manual (bukan output model); `checkout.bad.md` = fixture buruk yang HARUS gagal (uji mutasi scorer).
- `node evals/score.mjs` -> skor deterministik 8 cek per kasus, tulis `evals/results.md`, exit 1 bila ada hasil menyimpang dari `expect`.
- `evals/run.sh` (opsional, memakai kuota) menghasilkan output baru dari Prompt 01 lewat `claude -p`.
- Belum ada: perbaikan prompt yang menaikkan skor (butuh run model nyata; keputusan user soal kuota).

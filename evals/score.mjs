// S-C1: skor deterministik untuk output Prompt 01 (requirement -> test case). Tanpa API/jaringan.
// Pakai: node evals/score.mjs   (tulis evals/results.md; exit 1 kalau ada kasus yang hasilnya menyimpang dari 'expect')
import process from 'node:process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), 'prompt01');
const TYPES = ['positif', 'negatif', 'edge'];

export function parseRows(md) {
  // Hanya tabel test case pertama (header berisi kolom ID); tabel lain (mis. jawaban klarifikasi) diabaikan.
  const all = md.split('\n');
  const start = all.findIndex((l) => /^\s*\|\s*ID\s*\|/i.test(l));
  if (start < 0) return [];
  let end = start;
  while (end < all.length && all[end].trim().startsWith('|')) end++;
  const lines = all.slice(start, end);
  const header = 0;
  const cells = (l) =>
    l
      .trim()
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((c) => c.trim());
  const cols = cells(lines[header]).map((c) => c.toLowerCase());
  return lines.slice(header + 2).map((l) => {
    const v = cells(l);
    return Object.fromEntries(cols.map((c, i) => [c, v[i] ?? '']));
  });
}

export function scoreOutput(md, kase) {
  const rows = parseRows(md);
  const text = rows
    .map((r) => Object.values(r).join(' '))
    .join('\n')
    .toLowerCase();
  const full = md.toLowerCase();
  const checks = [];
  const add = (name, ok, detail = '') => checks.push({ name, ok, detail });

  const uncovered = kase.ac
    .map((kw, i) => ({ i: i + 1, kw }))
    .filter(({ kw }) => !kw.some((k) => text.includes(k.toLowerCase())));
  add(
    'semua AC tercakup',
    rows.length > 0 && uncovered.length === 0,
    uncovered.map((u) => `AC${u.i}`).join(','),
  );
  const count = (t) =>
    rows.filter((r) => (r['tipe'] || r['tipe (positif/negatif/edge)'] || '').toLowerCase() === t).length;
  add('ada test positif', count('positif') > 0);
  add('ada test negatif', count('negatif') > 0);
  add('ada test edge', count('edge') > 0);
  const badRows = rows.filter((r) => {
    const ok =
      /^TC-\d+/.test(r['id']) &&
      /^P[123]$/.test(r['prioritas']) &&
      /@(smoke|regression)/.test(r['tag']) &&
      /^(UI|API)/.test(r['layer']) &&
      TYPES.includes((r['tipe'] || '').toLowerCase());
    return !ok;
  });
  add(
    'format baris valid (ID, tipe, P1-P3, tag, layer)',
    rows.length > 0 && badRows.length === 0,
    badRows.map((r) => r['id']).join(','),
  );
  const found = kase.forbiddenTerms.filter((t) => text.includes(t.toLowerCase()));
  add('tidak ada field/fitur di luar story', found.length === 0, found.join(','));
  add('ada bagian pertanyaan terbuka', /pertanyaan terbuka/.test(full));
  const m = Object.fromEntries(TYPES.map((t) => [t, new RegExp(`${t}\\s*:\\s*(\\d+)`).exec(full)?.[1]]));
  const countsOk = TYPES.every((t) => m[t] !== undefined && Number(m[t]) === count(t));
  add(
    'jumlah per tipe cocok dengan tabel',
    countsOk,
    TYPES.map((t) => `${t} ${m[t] ?? '-'}/${count(t)}`).join(' '),
  );
  const passed = checks.filter((c) => c.ok).length;
  return { checks, passed, total: checks.length, score: Math.round((100 * passed) / checks.length) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { cases } = JSON.parse(readFileSync(join(dir, 'cases.json'), 'utf8'));
  let exit = 0;
  const out = [
    '# Hasil eval Prompt 01',
    '',
    'Dihasilkan `node evals/score.mjs` (deterministik, tanpa API). Kasus `expect: fail` = fixture buruk yang harus dinilai gagal (uji mutasi scorer).',
    '',
    '| Kasus | Asal output | Skor | Lolos semua? | Harapan | Cek gagal |',
    '| --- | --- | --- | --- | --- | --- |',
  ];
  for (const k of cases) {
    const r = scoreOutput(readFileSync(join(dir, k.output), 'utf8'), k);
    const all = r.passed === r.total;
    const as = all ? 'pass' : 'fail';
    if (as !== k.expect) exit = 1;
    const fails =
      r.checks
        .filter((c) => !c.ok)
        .map((c) => `${c.name}${c.detail ? ` (${c.detail})` : ''}`)
        .join('; ') || '-';
    out.push(
      `| ${k.id} | ${k.origin} | ${r.score} (${r.passed}/${r.total}) | ${all ? 'ya' : 'tidak'} | ${k.expect} | ${fails} |`,
    );
    process.stdout.write(
      `${k.id}: ${r.score} (${r.passed}/${r.total}) expect=${k.expect} -> ${as === k.expect ? 'OK' : 'MENYIMPANG'}` +
        '\n',
    );
  }
  writeFileSync(join(dir, '..', 'results.md'), out.join('\n') + '\n');
  process.exit(exit);
}

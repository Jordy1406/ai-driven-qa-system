// S-B4: tambah satu titik (p95, avg, error rate) dari `k6 --summary-export` ke history, lalu susun tren.
// Pakai: node scripts/k6-trend.mjs [summary.json]
// Env: K6_HISTORY_DIR (folder history persisten di luar workspace; default perf/reports), GITHUB_SHA, K6_TREND_LABEL.
// Keluaran di perf/reports/: k6-history.json, k6-trend.md, k6-trend.html (grafik p95 SVG).
import process from 'node:process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const summaryPath = process.argv[2] || 'perf/reports/summary.json';
const outDir = 'perf/reports';
const histDir = process.env.K6_HISTORY_DIR || outDir;
const histFile = join(histDir, 'k6-history.json');
const keep = 30;

export function point(summary, meta) {
  const m = summary.metrics;
  const d = m.http_req_duration;
  const v = d.values ?? d; // format k6 lama membungkus di `values`
  const f = m.http_req_failed;
  const fv = f.values ?? f;
  return {
    ts: meta.ts,
    commit: meta.commit,
    p95: Number(v['p(95)']),
    avg: Number(v.avg),
    errorRate: Number(fv.value ?? fv.rate ?? 0),
    reqs: Number((m.http_reqs.values ?? m.http_reqs).count ?? 0),
  };
}

export function renderMd(h) {
  const rows = h.map(
    (p, i) =>
      `| ${i + 1} | ${p.ts} | ${p.commit} | ${p.p95.toFixed(1)} | ${p.avg.toFixed(1)} | ${(p.errorRate * 100).toFixed(2)}% | ${p.reqs} |`,
  );
  return [
    '# Tren p95 k6 (smoke, server publik)',
    '',
    '| # | Waktu (UTC) | Commit | p95 (ms) | avg (ms) | Error rate | Request |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...rows,
    '',
  ].join('\n');
}

export function renderHtml(h) {
  const W = 640,
    H = 260,
    pad = 40;
  const max = Math.max(...h.map((p) => p.p95), 1) * 1.15;
  const x = (i) => pad + (h.length === 1 ? (W - 2 * pad) / 2 : (i * (W - 2 * pad)) / (h.length - 1));
  const y = (val) => H - pad - (val / max) * (H - 2 * pad);
  const pts = h.map((p, i) => `${x(i).toFixed(1)},${y(p.p95).toFixed(1)}`).join(' ');
  const dots = h
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(p.p95).toFixed(1)}" r="4"><title>${p.ts} ${p.commit}: p95 ${p.p95.toFixed(1)} ms</title></circle><text x="${x(i).toFixed(1)}" y="${(y(p.p95) - 8).toFixed(1)}" font-size="10" text-anchor="middle">${p.p95.toFixed(0)}</text>`,
    )
    .join('');
  return `<!doctype html><meta charset="utf-8"><title>Tren p95 k6</title><body style="font-family:sans-serif"><h1>Tren p95 k6 (smoke)</h1>
<svg width="${W}" height="${H}" role="img" aria-label="p95 per run (ms)"><line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" stroke="#888"/><line x1="${pad}" y1="${pad}" x2="${pad}" y2="${H - pad}" stroke="#888"/>
<text x="4" y="${pad}" font-size="10">${max.toFixed(0)} ms</text><text x="4" y="${H - pad}" font-size="10">0</text>
<polyline fill="none" stroke="#2563eb" stroke-width="2" points="${pts}"/><g fill="#2563eb">${dots}</g></svg>
<pre>${renderMd(h)}</pre></body>`;
}

if (!existsSync(summaryPath)) {
  process.stderr.write(`Tidak ada ${summaryPath}; jalankan k6 dengan --summary-export dulu.\n`);
  process.exit(1);
}
const summary = JSON.parse(readFileSync(summaryPath, 'utf8'));
const meta = {
  ts: new Date().toISOString().slice(0, 19).replace('T', ' '),
  commit: (process.env.GITHUB_SHA || process.env.K6_TREND_LABEL || 'local').slice(0, 7),
};
mkdirSync(histDir, { recursive: true });
mkdirSync(outDir, { recursive: true });
const history = existsSync(histFile) ? JSON.parse(readFileSync(histFile, 'utf8')) : [];
history.push(point(summary, meta));
const trimmed = history.slice(-keep);
writeFileSync(histFile, JSON.stringify(trimmed, null, 2));
writeFileSync(join(outDir, 'k6-history.json'), JSON.stringify(trimmed, null, 2));
writeFileSync(join(outDir, 'k6-trend.md'), renderMd(trimmed));
writeFileSync(join(outDir, 'k6-trend.html'), renderHtml(trimmed));
process.stdout.write(renderMd(trimmed) + '\n');

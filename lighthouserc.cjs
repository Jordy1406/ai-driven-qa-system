/* global module, process */
// S-D4 Lighthouse CI. Hanya halaman publik SauceDemo (login), 1 run per CI = bukan load test.
// Budget skor = angka contoh di docs/PLAYBOOK.md S-D4 (performa 70, aksesibilitas 90), BUKAN SLA;
// ubah hanya dengan keputusan QA (guardrail #4).
module.exports = {
  ci: {
    collect: {
      url: [process.env.BASE_URL || 'https://www.saucedemo.com/'],
      numberOfRuns: 1,
      // Pakai Chromium milik Playwright supaya tidak perlu install Chrome terpisah.
      chromePath: process.env.CHROME_PATH,
      settings: { preset: 'desktop', chromeFlags: '--headless=new --no-sandbox' },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.7 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
      },
    },
    upload: { target: 'filesystem', outputDir: 'reports/lighthouse' },
  },
};

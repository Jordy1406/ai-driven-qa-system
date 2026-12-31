import allureReporter from '@wdio/allure-reporter';

const isCI = !!process.env.CI;

export const shared: Partial<WebdriverIO.Config> = {
  runner: 'local',
  hostname: '127.0.0.1',
  port: 4723,
  maxInstances: 1, // naikkan kalau punya >1 device; beri appium:systemPort berbeda per device Android
  logLevel: 'warn',
  waitforTimeout: 15_000,
  connectionRetryTimeout: 180_000,
  connectionRetryCount: 1,
  // Appium dijalankan otomatis oleh service ini (pakai appium yang terpasang global)
  services: [['appium', { command: 'appium', args: { relaxedSecurity: true } }]],
  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 180_000,
    retries: isCI ? 2 : 0,
    // Filter tag: GREP=@smoke npm run test:android
    grep: process.env.GREP,
  },
  reporters: ['spec', ['allure', { outputDir: 'allure-results', disableWebdriverStepsReporting: true }]],

  // Simpan screenshot ke report saat test gagal
  afterTest: async function (_test, _context, { passed }) {
    if (!passed) {
      const png = await driver.takeScreenshot();
      allureReporter.addAttachment('screenshot-gagal', Buffer.from(png, 'base64'), 'image/png');
    }
  },
};

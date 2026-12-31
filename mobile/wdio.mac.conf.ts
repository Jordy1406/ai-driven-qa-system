import allureReporter from '@wdio/allure-reporter';
import { shared } from './wdio.shared.conf';
import { buildMacCaps } from './config/capabilities';

// Desktop macOS via Appium Mac2. Butuh izin Accessibility + automation mode (lihat README).
export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['./specs/mac/**/*.spec.ts'],
  capabilities: [buildMacCaps()],
  before: () => {
    allureReporter.addLabel('device', 'mac');
  },
};

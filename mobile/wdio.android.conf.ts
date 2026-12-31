import allureReporter from '@wdio/allure-reporter';
import { shared } from './wdio.shared.conf';
import { buildCaps, deviceLabel } from './config/capabilities';

// Default Android = emulator. HP asli: npm run test:android:real
export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['./specs/android/**/*.spec.ts', './specs/shared/**/*.spec.ts'],
  capabilities: [buildCaps('android', 'virtual')],
  before: () => {
    allureReporter.addLabel('device', deviceLabel('android', 'virtual'));
  },
};

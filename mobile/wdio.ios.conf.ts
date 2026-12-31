import allureReporter from '@wdio/allure-reporter';
import { shared } from './wdio.shared.conf';
import { buildCaps, deviceLabel } from './config/capabilities';

// Default iOS = iPhone asli. Simulator: npm run test:ios:sim
export const config: WebdriverIO.Config = {
  ...shared,
  specs: ['./specs/ios/**/*.spec.ts', './specs/shared/**/*.spec.ts'],
  capabilities: [buildCaps('ios', 'real')],
  before: () => {
    allureReporter.addLabel('device', deviceLabel('ios', 'real'));
  },
};

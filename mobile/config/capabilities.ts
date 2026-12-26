import dotenv from 'dotenv';
import path from 'node:path';

export type Platform = 'android' | 'ios';
export type Device = 'virtual' | 'real';

/**
 * Satu pintu untuk memilih device.
 * - DEVICE=virtual -> emulator Android / iOS Simulator
 * - DEVICE=real    -> HP Android / iPhone asli via USB
 * Nilai dibaca dari .env.<platform>.<device>. Env yang sudah ada (mis. dari CI) tidak ditimpa.
 */
export function resolveDevice(fallback: Device): Device {
  const d = process.env.DEVICE ?? fallback;
  if (d !== 'virtual' && d !== 'real') throw new Error(`DEVICE harus 'virtual' atau 'real', dapat: ${d}`);
  return d;
}

const abs = (p?: string) => (p ? path.resolve(p) : undefined);

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Env ${name} belum diisi. Cek file .env yang sesuai (lihat .env.example).`);
  return v;
}

export function buildCaps(platform: Platform, fallback: Device): WebdriverIO.Capabilities {
  const device = resolveDevice(fallback);
  dotenv.config({ path: `.env.${platform}.${device}`, quiet: true });
  const e = process.env;

  if (platform === 'android') {
    const caps: Record<string, unknown> = {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:app': abs(e.ANDROID_APP),
      'appium:appPackage': e.ANDROID_APP_PACKAGE,
      'appium:appActivity': e.ANDROID_APP_ACTIVITY,
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
    };
    if (device === 'real' || e.UDID) {
      // HP asli, atau emulator yang sudah menyala (mis. di CI): pakai udid dari `adb devices`
      caps['appium:udid'] = required('UDID');
    } else {
      // Appium menyalakan emulator sendiri dari nama AVD
      caps['appium:avd'] = required('AVD');
      caps['appium:avdLaunchTimeout'] = 180_000;
    }
    return clean(caps);
  }

  const caps: Record<string, unknown> = {
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:platformVersion': e.IOS_VERSION,
    'appium:wdaLaunchTimeout': 120_000,
    'appium:newCommandTimeout': 240,
  };
  if (device === 'virtual') {
    caps['appium:deviceName'] = required('IOS_DEVICE_NAME');
    caps['appium:app'] = abs(e.IOS_APP);
    caps['appium:bundleId'] = e.IOS_BUNDLE_ID;
    // Locale tetap Inggris supaya label keyboard/dialog sama di semua mesin (mesin ini default Indonesia)
    caps['appium:language'] = 'en';
    caps['appium:locale'] = 'en_US';
    caps['appium:connectHardwareKeyboard'] = true;
  } else {
    caps['appium:udid'] = required('UDID');
    caps['appium:xcodeOrgId'] = required('TEAM_ID');
    caps['appium:xcodeSigningId'] = 'Apple Development';
    caps['appium:updatedWDABundleId'] = required('WDA_BUNDLE_ID');
    caps['appium:allowProvisioningDeviceRegistration'] = true;
    if (e.IOS_BUNDLE_ID) caps['appium:bundleId'] = e.IOS_BUNDLE_ID;
    else caps['appium:app'] = abs(required('IOS_APP'));
  }
  return clean(caps);
}

export function buildMacCaps(): WebdriverIO.Capabilities {
  dotenv.config({ path: '.env.mac', quiet: true });
  return clean({
    platformName: 'mac',
    'appium:automationName': 'Mac2',
    'appium:bundleId': process.env.MAC_BUNDLE_ID ?? 'com.apple.calculator',
  });
}

// Buang key yang undefined supaya Appium tidak protes
function clean(caps: Record<string, unknown>): WebdriverIO.Capabilities {
  return Object.fromEntries(
    Object.entries(caps).filter(([, v]) => v !== undefined),
  ) as WebdriverIO.Capabilities;
}

/** Label device untuk report, mis. "android-virtual" */
export function deviceLabel(platform: Platform | 'mac', fallback: Device = 'virtual'): string {
  return platform === 'mac' ? 'mac' : `${platform}-${process.env.DEVICE ?? fallback}`;
}

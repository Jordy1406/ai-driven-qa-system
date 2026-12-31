import { androidId } from './platform';

/** Layar "QR Code Scanner" (menu samping). Diverifikasi lewat uiautomator dump (S-D1, 2026-12-30). HANYA Android. */
export class QrScannerScreen {
  /** Judul layar; tidak punya accessibility id -> resource-id */
  get title() {
    return $(androidId('qrCodeTV'));
  }

  /** Area preview kamera (hanya ada kalau izin kamera diberikan) */
  get cameraPreview() {
    return $(androidId('previewView'));
  }
}

export const qrScanner = new QrScannerScreen();

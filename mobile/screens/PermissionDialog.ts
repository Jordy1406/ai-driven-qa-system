/**
 * Dialog izin runtime milik sistem Android (package com.android.permissioncontroller), bukan milik app.
 * Tombol dialog tidak punya accessibility id (content-desc kosong) -> pakai resource-id sistem.
 * Diverifikasi lewat `uiautomator dump` di emulator API 34 (S-D1, 2026-12-30). HANYA Android.
 */
const sysId = (id: string) => `id=com.android.permissioncontroller:id/${id}`;

export class PermissionDialog {
  get message() {
    return $(sysId('permission_message'));
  }

  get allowWhileUsingButton() {
    return $(sysId('permission_allow_foreground_only_button'));
  }

  async allowWhileUsingApp() {
    await this.allowWhileUsingButton.waitForDisplayed();
    await this.allowWhileUsingButton.click();
  }
}

export const permissionDialog = new PermissionDialog();

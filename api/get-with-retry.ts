import { expect, type APIRequestContext, type APIResponse } from '@playwright/test';

export const MAX_ATTEMPTS = 3;
// Batas harness per percobaan (bukan SLA): request yang menggantung dihitung sebagai koneksi gagal.
export const ATTEMPT_TIMEOUT_MS = 10_000;

/**
 * GET untuk server publik yang kadang 5xx. Hanya 5xx / koneksi gagal yang diulang (maks 3x);
 * 2xx dan 4xx langsung dikembalikan supaya tetap dinilai oleh assertion test.
 * Tetap gagal setelah 3x -> error "Environment: ..." (bukan pelanggaran kontrak).
 */
export async function getWithRetry(
  request: APIRequestContext,
  url: string,
  options: { params?: Record<string, string>; headers?: Record<string, string> } = {},
): Promise<APIResponse> {
  let attempts = 0;
  let res: APIResponse | undefined;
  let lastProblem = '';

  await expect(async () => {
    attempts++;
    try {
      res = await request.get(url, { ...options, timeout: ATTEMPT_TIMEOUT_MS });
      lastProblem = res.status() >= 500 ? `HTTP ${res.status()}` : '';
    } catch (error) {
      res = undefined;
      lastProblem = `koneksi gagal: ${(error as Error).message.split('\n')[0]}`;
    }
    // Pada percobaan terakhir callback dibiarkan lolos; kegagalannya dilaporkan di bawah.
    if (lastProblem && attempts < MAX_ATTEMPTS) throw new Error(lastProblem);
  }).toPass({ intervals: [500, 1_500], timeout: MAX_ATTEMPTS * ATTEMPT_TIMEOUT_MS + 5_000 });

  if (!res || lastProblem) {
    throw new Error(
      `Environment: Petstore 5xx/tidak terjangkau setelah ${attempts} percobaan (${lastProblem}) ${url}`,
    );
  }
  return res;
}

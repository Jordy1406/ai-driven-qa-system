// Profil beban k6. Pilih dengan: k6 run -e PROFILE=load ...
// Server publik (Restful Booker, QuickPizza) HANYA untuk smoke.
// load/stress/spike jalankan ke server sendiri atau staging.
export const profiles = {
  smoke: { vus: 1, duration: '30s' },
  load: {
    stages: [
      { duration: '1m', target: 20 },
      { duration: '3m', target: 20 },
      { duration: '1m', target: 0 },
    ],
  },
  stress: {
    stages: [
      { duration: '2m', target: 50 },
      { duration: '2m', target: 100 },
      { duration: '1m', target: 0 },
    ],
  },
  spike: {
    stages: [
      { duration: '10s', target: 100 },
      { duration: '30s', target: 100 },
      { duration: '10s', target: 0 },
    ],
  },
};

export function pickProfile(name) {
  const p = profiles[name];
  if (!p) throw new Error(`PROFILE tidak dikenal: ${name}. Pilihan: ${Object.keys(profiles).join(', ')}`);
  return p;
}

# [DRAF] iOS: harga produk di katalog tidak terbaca oleh accessibility (label = "Product Price")

- Status: **menunggu keputusan QA** (draf, belum dikirim ke tracker; guardrail #1)
- Severity usulan: Minor (tidak memblokir alur beli; berdampak ke aksesibilitas VoiceOver dan otomasi)
- Confidence: sedang (diamati di simulator iPhone 16 Pro iOS 18.4 + My Demo App iOS 2.4.0; belum dicek di iPhone asli, dan belum ada dokumen yang menyatakan harga HARUS terbaca)
- Tanggal: 2026-12-22
- Lingkungan: My Demo App iOS 2.4.0 (`com.saucelabs.mydemo.app.ios`), simulator iPhone 16 Pro, iOS 18.4, Appium 4.1.0 + xcuitest 13.11.1

## Langkah
1. Buka app, layar Katalog tampil.
2. Ambil page source (Appium) atau aktifkan VoiceOver pada kartu produk pertama.

## Hasil sebenarnya
Elemen harga di tiap kartu produk punya `name`, `label`, dan `value` yang sama: "Product Price". Teks harga sebenarnya tidak terbaca.

```xml
<XCUIElementTypeStaticText value="Sauce Labs Backpack - Black" name="Product Name" label="Sauce Labs Backpack - Black" ... />
<XCUIElementTypeStaticText value="Product Price" name="Product Price" label="Product Price" ... />
```

Nama produk terbaca dengan benar (`label` = nama produk); harga tidak.

## Hasil yang diharapkan
Label elemen harga berisi harga (mis. "$ 29.99"), seperti di layar detail (`name="Price"`, `label="$ 29.99"`) dan di Cart (`name="$ 29.99"`). Ini asumsi dari perbandingan antar layar; belum ada aturan tertulis, jadi perlu klarifikasi QA (guardrail #6).

## Dampak
- Pengguna VoiceOver tidak mendengar harga di katalog.
- Otomasi tidak bisa membandingkan harga katalog vs detail di iOS. Test iOS saat ini hanya membandingkan nama dan memeriksa format harga detail (`mobile/specs/shared/product.spec.ts`); `cart.spec.ts` mengambil harga dari layar detail.

## Pertanyaan untuk QA
1. Apakah ini bug app, atau memang accessibility id sengaja menimpa label (pola demo app untuk automation)?
2. Kalau sengaja, apakah ada cara baca harga di katalog (mis. accessibility value)?

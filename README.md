# MathVerse 3D — Virtual Mathematics Laboratory

Game edukasi 3D berbasis **Vite + React + React Three Fiber**. Siswa menjelajah free room matematika dan masuk ke lima rumah simulasi:

1. Laboratorium Navigasi Vektor
2. Pusat Radar Lingkaran
3. Observatorium Data Kota
4. Galeri Transformasi Fungsi
5. Studio Dimensi Tiga

Aplikasi berjalan lokal di browser, menyimpan progres melalui `localStorage`, dan dapat mengekspor data eksplorasi `.json`. **Tidak memerlukan API key Gemini.**

## Menjalankan proyek

Prasyarat: Node.js versi modern (Node.js 20+ disarankan).

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite pada terminal.

## Build produksi

```bash
npm run build
npm run preview
```

## Kontrol permainan

- `W A S D` atau tombol panah: berjalan
- `Shift`: berlari
- `E`: masuk ke laboratorium saat berada dekat pintu
- `P`: membuka dashboard progres

## Catatan versi pembaruan

- Persistence dan event log telah diterapkan pada Lab Lingkaran dan Statistika.
- Scatter plot statistika sudah aktif digunakan.
- Lab Dimensi Tiga menampilkan balok 3D, kubus satuan, volume, luas permukaan, dan tantangan desain efisien.
- Laboratorium dimuat secara lazy untuk membantu ukuran initial bundle.
- Komponen `ActivityItem` telah dipindahkan ke `src/labs/shared/`.

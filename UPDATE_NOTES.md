# MathVerse 3D — Pembaruan Lengkap dengan Studio Dimensi Tiga

## Fitur yang ditambahkan
- Rumah simulasi kelima: **Studio Dimensi Tiga** dengan bangunan berbentuk studio poliedron/atap piramida dan ikon kubus berputar.
- Simulator 3D balok: slider panjang, lebar, tinggi; rotasi; orbit kamera; tampilan kubus satuan; volume dan luas permukaan.
- Tantangan desain kemasan efisien: volume 24 satuan³ dengan luas permukaan maksimum 52 satuan².
- Instalasi kubus satuan di free room untuk memperkuat nuansa matematika ruang.

## Pembaruan laboratorium lama
- **Lingkaran**: state tersimpan, notasi tanda persamaan diperbaiki, luas/keliling ditampilkan, target challenge baru.
- **Statistika**: state tersimpan, dot plot + scatter plot aktif, garis kecenderungan, titik menyimpang, refleksi yang lebih tepat.
- **Vektor & Fungsi**: memakai komponen aktivitas bersama dan perlindungan event mount berulang.

## Pembaruan teknis
- Storage progres menjadi `mathverse-3d-progress-v3` dengan migrasi otomatis dari v1/v2.
- Event log parameter dipadatkan agar tidak terlalu bising saat slider digeser cepat.
- Lab menggunakan `React.lazy` sehingga kode laboratorium terpecah menjadi chunk terpisah.
- Data eksplorasi tetap dapat diekspor dari dashboard sebagai JSON.

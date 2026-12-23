## Efek Visual Modern (React / JSX — Ringan & Ramah Performa)

1. **Cakupan Ketat (Hanya Tambah Efek):**
   - Tambahkan efek visual berbasis komponen/utilitas React & CSS yang ringan (seperti _scroll progress bar_ tipis, _subtle hover lift/spotlight_ pada kartu, atau transisi halus saat berpindah kategori/tab).
   - Dilarang mengubah struktur data, isi teks/konten, logika GitHub/kontak/n8n, atau memindahkan tahun `2024 – 2026` dari **Footer**.
2. **Aturan Performa (Target PageSpeed Tinggi & LCP Aman):**
   - Jangan menambahkan _library_ animasi baru atau membungkus elemen _above-the-fold_ (hero & gambar utama) dengan efek yang menunda tampilnya (`opacity: 0` saat awal muat).
   - Gunakan properti GPU-friendly (`transform` dan `opacity`), hindari _layout shift_ (`CLS` tetap `0`), dan pastikan kode tetap ringkas.
3. **Aksesibilitas & Mode Tampilan:**
   - Pastikan serasi di **Light Mode** dan **Dark Mode**, tidak menghalangi klik atau keterbacaan teks, dan nonaktif/minimal saat `prefers-reduced-motion` aktif.
4. **Verifikasi Wajib:** Jalankan `npm run build` dan pastikan sukses tanpa error.

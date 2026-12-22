# Portofolio Hilmi Aliza

Portofolio pribadi yang menampilkan profil, keahlian, proyek, galeri, dan aktivitas GitHub.

**Website:** [my-porto.hilmializa.my.id](https://my-porto.hilmializa.my.id/)

## Teknologi

- React dan Vite
- Tailwind CSS
- GitHub Actions untuk build dan deployment ke cPanel melalui FTP

## Menjalankan secara lokal

```bash
npm ci
npm run dev
```

## Validasi dan build

```bash
npm run lint
npm run build
```

Hasil build tersedia di direktori `dist/`.

## Deployment

Workflow `.github/workflows/deploy.yml` berjalan saat ada push ke branch `main` atau dijalankan manual dari tab **Actions**. Workflow membangun aplikasi, lalu mengunggah isi `dist/` ke cPanel.

Tambahkan secrets berikut di **Settings → Secrets and variables → Actions** pada repository:

- `FTP_SERVER`
- `FTP_USERNAME`
- `FTP_PASSWORD`

Cache HTTP untuk gambar disetel satu hari, aset build bernama hash satu tahun, dan `index.html` selalu divalidasi ulang. Cloudflare dapat menyajikan aset dari edge cache jika DNS website menggunakan proxy Cloudflare dan tidak ada Cache Rule yang mengganti header origin. Cache browser HTTP digunakan untuk kunjungan ulang; gambar tidak disimpan dalam LocalStorage.

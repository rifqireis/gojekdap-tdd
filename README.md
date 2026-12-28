# Website TDD Gojekdap (VitePress)

Sumber dokumentasi teknis resmi **Green Pendap Studio** untuk proyek **Gojekdap** (Godot 4).

## Perintah Lokal

```bash
npm install
npm run docs:dev      # Server lokal dengan hot reload
npm run docs:build    # Build statis ke .vitepress/dist/
npm run docs:preview  # Preview hasil build produksi
```

## Deploy ke GitHub Pages (Opsional)

Jika repositori sudah diunggah ke GitHub:
1. Di `.vitepress/config.mjs`, aktifkan dan sesuaikan `base: '/<nama-repo>/'` (kecuali memakai custom domain).
2. Di pengaturan GitHub repo, pilih **Settings → Pages → Source: GitHub Actions**.
3. Tambahkan workflow `.github/workflows/deploy-tdd.yml` yang menjalankan `npm ci` dan `npm run docs:build` di folder `docs/tdd/`, lalu upload `.vitepress/dist`.
4. Perbarui URL resmi di halaman `cetak-pdf.md` agar cover PDF snapshot mengarah ke website aktif.

## Snapshot PDF

Buka halaman **`/cetak-pdf`** atau **`/tdd-lite`** di browser lalu tekan `Ctrl/Cmd + P` → **Save as PDF**. Semua blok `<details>` akan terbuka otomatis dan navigasi web akan disembunyikan.

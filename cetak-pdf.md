# Snapshot PDF & Cara Cetak

<div class="pdf-cover-only">
  <p style="font-size: 0.9rem; color: #8B5A2B; margin: 0 0 0.75rem;"><strong>Green Pendap Studio</strong></p>
  <h1 style="font-size: 2rem; margin: 0 0 0.5rem; color: #2A4D33;">Technical Design Document — Gojekdap</h1>
  <p style="font-size: 1rem; color: #4D5E50; margin: 0 0 1.5rem;">Snapshot Eksternal (Versi Cetak / PDF)</p>
  <p><strong>Sumber Utama &amp; Terupdate:</strong><br/>
  <a href="https://rifqireis.github.io/gojekdap-tdd/">https://rifqireis.github.io/gojekdap-tdd/</a></p>
  <p style="color: #4D5E50;">PDF ini adalah snapshot eksternal. Jika terdapat perbedaan antara file ini dan website TDD, gunakan website sebagai acuan resmi.</p>
  <p style="font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; color: #8B5A2B; margin-top: 1.5rem;">Godot 4 · GDScript · PC (Steam)</p>
</div>

<p class="tdd-lead">Website ini adalah sumber utama yang selalu paling mutakhir. File PDF hanya digunakan sebagai snapshot eksternal untuk lampiran rapat atau bacaan offline.</p>

> Saat membagikan file PDF ke luar, cantumkan tautan website TDD di halaman sampul (*cover*).

## Opsi A — Cetak Cepat lewat Browser

1. Buka halaman yang ingin dijadikan PDF (umumnya [TDD Lite](/tdd-lite)).
2. Tekan **`Ctrl + P`** (Windows/Linux) atau **`Cmd + P`** (macOS).
3. Pilih **Destination → Save as PDF**.
4. Matikan **Headers and footers** dan aktifkan **Background graphics**.
5. Semua blok lipat `<details>` terbuka otomatis saat dicetak, dan navigasi/sidebar otomatis disembunyikan.

## Opsi B — Gabung Semua Halaman (Rilis Milestone)

Untuk snapshot penuh satu dokumen saat Rapat Besar atau milestone besar, gunakan script generator berbasis browser headless (mis. Playwright) yang merender daftar halaman sidebar ditambah halaman cover berisi URL website resmi ke satu file `gojekdap-tdd-vX.Y.pdf`.

Website ini aktif di [https://rifqireis.github.io/gojekdap-tdd/](https://rifqireis.github.io/gojekdap-tdd/). Perbarui URL tersebut apabila suatu saat berpindah ke custom domain.

## Konvensi Nama File Snapshot

```text
gojekdap-tdd-lite-YYYY-MM-DD.pdf     # Ringkasan satu halaman untuk rapat
gojekdap-tdd-full-v0.1.pdf           # Arsip lengkap per keputusan besar
```

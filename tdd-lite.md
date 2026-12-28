# TDD Lite

<p class="tdd-lead">Ringkasan satu halaman untuk seluruh anggota Green Pendap Studio. Ditulis singkat tanpa jargon berat agar keputusan teknis utama dapat dipahami dalam dua menit.</p>

## Inti Keputusan Saat Ini

| Topik | Keputusan | Status |
| :--- | :--- | :--- |
| **Engine & Bahasa** | Godot 4 dengan GDScript | Dikunci ([ADR-001](/adr/001-pemilihan-engine)) |
| **Platform Rilis** | PC (Steam) — Windows & Linux (`x86_64`) | Dikunci |
| **Tool Dialog** | Dialogue Manager + template `ChatBubble` kustom | Dikunci ([ADR-002](/adr/002-tool-dialog)) |
| **Struktur Proyek** | Hybrid (`core/`, `components/`, `features/`, `assets/`, `data/`, `ui/`) | Dikunci |
| **Kolaborasi Kode** | Git (`main` / `dev` / `feat/*`) + Git LFS untuk aset besar | Dikunci |
| **Arah Visual** | 2D / 2.5D / 3D ringan | <span class="tdd-badge-tbd">TBD</span> Menunggu CD |
| **Spesifikasi Minimum** | Target FPS, RAM, GPU minimum | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat |
| **PIC Ritme Sprint** | Transisi libur (1 mgg) ↔ kuliah (2 mgg) | <span class="tdd-badge-tbd">TBD</span> Menunggu pembagian director |

## Gambaran Arsitektur

Bayangkan struktur proyek Gojekdap seperti operasional ojek online:

- **`assets/` (Art & Audio)** — seragam, gambar motor, ekspresi wajah, dan efek suara. Dipisah agar tim art aman mengunggah aset tanpa menyentuh kode.
- **`data/` (Writer & Designer)** — naskah percakapan penumpang, daftar pesanan, dan teks berita dalam bentuk file teks/data sederhana.
- **`core/` (Pusat Sistem)** — `EventBus` (pengumuman lintas fitur), `Service` (waktu, uang, cerita, order), dan `SaveRepository` (penyimpanan progres pemain).
- **`components/` (Komponen Umum)** — bagian kecil siap pakai ulang di banyak fitur, seperti penampil ekspresi atau area interaksi.
- **`features/` (Fitur Game)** — folder mandiri untuk tiap bagian (`driving/`, `mirror/`, `phone/`, `dialogue/`, `daily_life/`) dengan *scene* dan *script* di satu tempat.

## Aturan Kolaborasi

1. **Pisahkan wilayah kerja.** Kevin bekerja di `data/dialogues/`, Haekal di `assets/`, dan tiap programmer memegang folder atau scene berbeda di `features/`.
2. **TDD bukan catatan harian.** Dokumen ini hanya diperbarui saat ada keputusan arsitektur atau konvensi baru yang dicatat lewat [ADR](/adr/).
3. **Website sebagai sumber utama.** Versi PDF hanya menjadi snapshot eksternal untuk rapat offline atau arsip milestone.

## Tautan Terkait

- [Struktur Folder](/arsitektur/struktur-folder) dan [Alur Data](/arsitektur/alur-data)
- [Dialog & ChatBubble](/panduan/dialog)
- [Konvensi Penamaan](/kolaborasi/konvensi-penamaan) dan [Git, LFS & DoD](/kolaborasi/git-dan-asset)

# TDD Ringkas

<p class="tdd-lead">Ringkasan satu halaman untuk seluruh tim Green Pendap Studio, tanpa jargon berat agar keputusan teknis utama cepat dipahami.</p>

## Keputusan Utama

| Topik | Keputusan | Status |
| :--- | :--- | :--- |
| **Engine & Bahasa** | Godot 4 (GDScript) | Dikunci ([ADR-001](/adr/001-pemilihan-engine)) |
| **Platform Rilis** | PC (Steam): Windows (`x86_64`), macOS opsional | Dikunci |
| **Tool Dialog** | Dialogue Manager + template `ChatBubble` kustom | Dikunci ([ADR-002](/adr/002-tool-dialog)) |
| **Lokalisasi** | `TranslationServer` (`.csv`) + ekspor Dialogue Manager | Dikunci (daftar bahasa <span class="tdd-badge-tbd">TBD</span>) |
| **Struktur Proyek** | Hybrid (`core/`, `components/`, `features/`, `assets/`, `data/`, `ui/`) | Dikunci |
| **Kolaborasi** | Git (`main` / `dev` / `feat/*`) + Git LFS | Dikunci |
| **Arah Visual** | 2D / 2.5D / 3D ringan | <span class="tdd-badge-tbd">TBD</span> Menunggu CD |
| **Spesifikasi Minimum** | Target FPS, RAM, GPU minimum | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat |
| **PIC Ritme Sprint** | Transisi libur (1 mgg) dan kuliah (2 mgg) | <span class="tdd-badge-tbd">TBD</span> Menunggu pembagian director |

## Gambaran Arsitektur

- **`assets/` (Art & Audio):** gambar, ekspresi wajah, dan suara. Dipisah supaya tim art bisa mengunggah aset tanpa menyentuh kode.
- **`data/` (Writer & Designer):** naskah dialog, daftar pesanan, dan teks berita dalam file teks atau resource sederhana.
- **`core/` (Pusat Sistem):** `EventBus` untuk sinyal lintas fitur, `Service` untuk aturan game, dan `SaveRepository` untuk simpan/muat data.
- **`components/` (Komponen Umum):** bagian kecil yang dipakai ulang di banyak fitur, seperti penampil ekspresi dan area interaksi.
- **`features/` (Fitur Game):** folder mandiri per bagian game (`driving/`, `mirror/`, `phone/`, `dialogue/`, `daily_life/`) dengan scene dan script di satu tempat.

## Aturan Kolaborasi

1. **Batas folder jelas:** Kevin bekerja di `data/dialogues/`, Haekal di `assets/`, dan tiap programmer memegang fitur atau scene berbeda di `features/`.
2. **Perubahan lewat ADR:** dokumen diperbarui hanya saat ada keputusan baru yang dicatat di [Indeks ADR](/adr/).
3. **Website sebagai acuan utama:** unduhan `.md` di menu Downloads selalu dibuat dari isi website ini.

## Tautan Terkait

- [Struktur Folder](/arsitektur/struktur-folder) dan [Alur Data](/arsitektur/alur-data)
- [Dialog & ChatBubble](/panduan/dialog) dan [Lokalisasi (Multi-Bahasa)](/panduan/lokalisasi)
- [Konvensi Penamaan](/kolaborasi/konvensi-penamaan) dan [Git, LFS & DoD](/kolaborasi/git-dan-asset)

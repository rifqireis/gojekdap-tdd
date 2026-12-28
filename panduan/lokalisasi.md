# Panduan: Lokalisasi (Multi-Bahasa)

<p class="tdd-lead">Teks yang tampil ke pemain tidak ditulis langsung di script atau scene. Seluruh teks diambil dari file bahasa memakai <code>TranslationServer</code> bawaan Godot 4 agar bahasa bisa diganti tanpa mengubah kode.</p>

## Target Bahasa

- **Daftar bahasa final:** <span class="tdd-badge-tbd">TBD</span> Menunggu keputusan Creative Director (bahasa utama `id`, kandidat rilis Steam `en`).

## Struktur Folder `res://data/localization/`

```text
res://data/localization/
├── ui.csv              # Menu, tombol, label HP, popup, notifikasi
├── orders.csv          # Judul & deskripsi pesanan NPC / barang / makanan
├── news.csv            # Judul & isi berita pagi/malam
├── dialogues/          # Hasil ekspor CSV / PO dari Dialogue Manager
└── glossary.md         # Padanan istilah lokal (ojol, pinjol, judol, bang, dll.)
```

> Godot otomatis mengompilasi file `.csv` menjadi file `.translation` ketika disimpan. Daftarkan seluruh hasil `.translation` di **Project Settings -> Localization -> Translations**.

## Format Key Standar

Gunakan huruf kapital (`SCREAMING_SNAKE_CASE`) dengan awalan kategori:

| Awalan | Cakupan | Contoh |
| :--- | :--- | :--- |
| `UI_` | Tombol, tab, label HUD, layar HP | `UI_PLAY`, `UI_ACCEPT_ORDER`, `UI_DEBT_LABEL` |
| `ORDER_` | Nama & deskripsi pesanan | `ORDER_FOOD_BAKSO_TITLE` |
| `NEWS_` | Berita harian pagi/malam | `NEWS_DAY1_MORNING_TITLE` |
| `ERR_` | Pesan gagal atau validasi | `ERR_STAMINA_LOW` |

## Alur Teks Non-Dialog (`.csv`)

Contoh isi `res://data/localization/ui.csv`:

```csv
keys,id,en
UI_PLAY,Mulai,Play
UI_ACCEPT_ORDER,Terima Pesanan,Accept Order
UI_STAMINA,Stamina,Stamina
UI_DEBT_LABEL,Sisa Utang,Remaining Debt
```

- Di Node `Label` atau `Button`, isi teks langsung dengan key seperti `UI_ACCEPT_ORDER`.
- Di GDScript, gunakan fungsi `tr("UI_ACCEPT_ORDER")`.
- Untuk mengganti bahasa saat runtime:

```gdscript
TranslationServer.set_locale("en")
```

> Simpan pilihan bahasa pemain di file pengaturan terpisah (`user://settings.cfg`) agar berlaku di semua slot save.

## Alur Dialog (`Dialogue Manager`)

Dialogue Manager mendukung ekspor dan impor translasi secara bawaan (CSV atau PO):

1. Beri ID statis pada baris di file `.dialogue` (plugin menyediakan generator otomatis):
   ```text
   B: Eh bang, habis ini mau ke mana lagi? [ID:char_b_01]
   ```
2. Ekspor seluruh teks dialog ke `res://data/localization/dialogues/`.
3. Penerjemah mengisi kolom bahasa target di file ekspor tanpa menyentuh file `.dialogue` asli.
4. Saat game berjalan, Dialogue Manager otomatis membaca locale aktif dari `TranslationServer`.

## Pembagian Kerja & Aturan Penting

- **Writer (Kevin):** menulis naskah sumber di `data/dialogues/` dan menjaga `glossary.md` agar nuansa istilah lokal tetap konsisten.
- **Translator / Editor:** hanya mengubah kolom bahasa target di `data/localization/`.
- **Programmer:** memakai key lewat `tr()` atau properti teks node, bukan string mentah.
- **Jangan terjemahkan ID internal:** `character_id`, `story_flag`, `order_id`, dan nama state animasi tetap `snake_case`.
- **Ruang UI fleksibel:** panjang kalimat antar bahasa bisa berbeda jauh, jadi `ChatBubble` dan panel HP wajib memakai *auto-wrap* dan tinggi dinamis.
- **Font fallback:** jika kelak mendukung aksara non-Latin (Jepang, Korea, Mandarin), tambahkan *fallback font* di Theme global Godot.

# Panduan: Animator & State Animasi

<p class="tdd-lead">Nama state animasi diseragamkan supaya kode cukup memanggil satu istilah standar untuk semua karakter dan UI.</p>

## `AnimatedSprite2D` vs `AnimationPlayer`

| Kebutuhan | Tool | Contoh |
| :--- | :--- | :--- |
| Flipbook / frame sederhana | `AnimatedSprite2D` | Ekspresi wajah di spion, ikon gerak |
| Transisi posisi, skala, warna, sync SFX | `AnimationPlayer` | Munculnya `ChatBubble`, buka/tutup HP, gerak motor |
| Campuran state kompleks | `AnimationTree` | Dipakai hanya jika dua opsi di atas tidak cukup |

## Nama Animasi & Mood Tag

Gunakan `snake_case` agar seragam antara Writer, Art, dan Programmer:

| Kategori | Nama Standar | Keterangan |
| :--- | :--- | :--- |
| **Mood / Ekspresi** | `neutral`, `happy`, `sad`, `angry`, `surprised`, `awkward`, `smirk`, `tired` | Sama persis dengan `# mood: ...` di file `.dialogue` |
| **UI** | `open`, `close`, `idle`, `pop_in`, `fade_out`, `pulse` | Untuk HP, tombol, chat bubble, notifikasi |
| **Motor** | `drive_idle`, `turn_left`, `turn_right`, `brake`, `stop` | Untuk animasi motor dan lampu merah |

## Catatan Export Asset

- Simpan sprite sheet di `res://assets/art/...` (tercakup Git LFS).
- Samakan ukuran grid frame dalam satu sprite sheet (mis. `256×256` px) supaya wajah di spion tidak bergeser saat ekspresi berganti.
- Siapkan satu animasi `neutral` di tiap karakter sebagai fallback.

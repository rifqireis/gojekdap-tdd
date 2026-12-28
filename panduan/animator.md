# Panduan: Animator & State Animasi

<p class="tdd-lead">Penamaan state animasi yang seragam di seluruh karakter dan UI membuat kode cukup memanggil satu nama standar tanpa menebak nama klip yang berbeda-beda.</p>

## `AnimatedSprite2D` vs `AnimationPlayer`

| Kebutuhan | Tool | Contoh di Gojekdap |
| :--- | :--- | :--- |
| Flipbook / frame-by-frame sederhana | `AnimatedSprite2D` | Ekspresi wajah karakter di spion, ikon beranimasi |
| Transisi properti, posisi, skala, warna, SFX sync | `AnimationPlayer` | Munculnya `ChatBubble`, transisi buka/tutup HP, *head bob* motor |
| Campuran state kompleks | `AnimationTree` (hanya jika perlu) | Hindari selama `AnimationPlayer` / `AnimatedSprite2D` sudah mencukupi |

## Standar Nama Animasi & Mood Tag

Gunakan `snake_case` secara konsisten antara Game Writer, Art Director, dan Programmer:

| Kategori | Nama Standar | Keterangan |
| :--- | :--- | :--- |
| **Mood / Ekspresi** | `neutral`, `happy`, `sad`, `angry`, `surprised`, `awkward`, `smirk`, `tired` | Harus sama persis dengan tag `# mood: ...` di file `.dialogue` |
| **UI Transition** | `open`, `close`, `idle`, `pop_in`, `fade_out`, `pulse` | Untuk HP, tombol, chat bubble, notifikasi |
| **Motor / Lingkungan** | `drive_idle`, `turn_left`, `turn_right`, `brake`, `stop` | Untuk gerak visual motor dan lampu merah |

## Aturan Asset & Export (Tim Art)

- Simpan sprite sheet atau frame di `res://assets/art/...` (tercakup Git LFS).
- Gunakan ukuran grid frame yang seragam dalam satu sprite sheet (mis. seluruh ekspresi satu karakter `256×256` px) agar posisi wajah di spion tidak bergeser saat berganti ekspresi.
- Sediakan satu animasi `neutral` wajib untuk setiap karakter sebagai fallback bila tag mood belum memiliki gambar khusus.

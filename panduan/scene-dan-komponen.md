# Panduan: Scene & Komponen

<p class="tdd-lead">Setiap scene di Godot harus bisa dijalankan dan diuji sendirian sebelum dipasang ke scene utama. Kebiasaan ini mencegah efek domino dan mengurangi konflik Git.</p>

## Checklist Membuat Scene Fitur Baru

1. **Tentukan folder yang tepat** di `res://features/<nama_fitur>/` (co-location: `.tscn` dan `.gd` berdampingan).
2. **Satu root node, satu tanggung jawab.** Beri nama root node `PascalCase` yang jelas (mis. `OrderPin`, `PhoneShell`, `ChatBubble`).
3. **Ekspos konfigurasi lewat `@export`.** Hindari *magic number* di dalam skrip agar mudah diatur dari Inspector.
4. **Dilarang memakai `get_parent()`.** Komunikasi ke parent wajib menggunakan `signal`.
5. **Uji mandiri (`F6`).** Pastikan scene tidak langsung crash saat dijalankan terpisah dari `main.tscn`.

## Checklist Membuat Komponen Reusable (`components/`)

Sebelum memindahkan sebuah script atau scene ke `res://components/`:

- [ ] Sudah lolos **Rule of Two** (dibutuhkan oleh dua fitur berbeda atau lebih).
- [ ] Bebas dependensi ke `features/` — hanya bergantung pada `core/` atau node bawaan Godot.
- [ ] Menggunakan `class_name` dan type hint lengkap (mis. `@export var character_id: StringName`).
- [ ] Memiliki komentar dokumentasi `##` singkat di atas script agar muncul di tooltip Inspector.

<details>
<summary>Template script komponen standar (GDScript)</summary>

```gdscript
## Menampilkan ekspresi karakter berdasarkan mood_tag yang diterima.
class_name MoodDisplayComponent
extends Node

signal mood_updated(mood: StringName)

@export var character_id: StringName
@export var fallback_mood: StringName = &"neutral"

var current_mood: StringName = &"neutral"

func set_mood(mood: StringName) -> void:
	current_mood = mood if mood != &"" else fallback_mood
	mood_updated.emit(current_mood)
```

</details>

# Panduan: Scene & Komponen

<p class="tdd-lead">Setiap scene sebaiknya bisa dijalankan sendirian sebelum dipasang ke scene utama agar error cepat ketahuan dan konflik Git berkurang.</p>

## Checklist Scene Fitur Baru

1. Simpan `.tscn` dan `.gd` bersebelahan di `res://features/<nama_fitur>/`.
2. Satu root node satu tanggung jawab, beri nama `PascalCase` yang jelas (mis. `OrderPin`, `PhoneShell`, `ChatBubble`).
3. Atur nilai yang sering diubah lewat `@export` supaya mudah disetel dari Inspector.
4. Hindari `get_parent()`. Gunakan `signal` untuk komunikasi ke parent.
5. Tes mandiri (`F6`) sebelum commit.

## Checklist Komponen Reusable (`components/`)

- [ ] Sudah dibutuhkan minimal oleh dua fitur berbeda (Rule of Two).
- [ ] Tidak mengimpor apa pun dari `features/`.
- [ ] Memakai `class_name` dan type hint lengkap.
- [ ] Komentar singkat hanya ditulis pada bagian yang butuh perhatian khusus, dependensi penting, atau logika yang sulit diikuti dari kode mentah.

<details>
<summary>Template script komponen (GDScript)</summary>

```gdscript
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

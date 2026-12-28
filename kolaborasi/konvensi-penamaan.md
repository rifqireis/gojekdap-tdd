# Konvensi Penamaan

<p class="tdd-lead">Seluruh file, node, script, dan aset mengikuti standar penamaan Godot 4 agar tim mudah mencari dan meninjau perubahan.</p>

## Kode GDScript & Node

| Elemen | Gaya | Contoh |
| :--- | :--- | :--- |
| **Folder & file** (`.gd`, `.tscn`, `.tres`, `.dialogue`) | `snake_case` | `chat_bubble.tscn`, `story_service.gd`, `char_a.dialogue` |
| **`class_name` & Node** | `PascalCase` | `ChatBubble`, `MoodDisplayComponent`, `OrderPin` |
| **Variabel & fungsi** | `snake_case` | `bond_level`, `current_stamina`, `set_flag()` |
| **Variabel / fungsi internal** | `_snake_case` | `_refresh_ui()`, `_active_tween` |
| **Konstanta & Enum** | `SCREAMING_SNAKE_CASE` | `MAX_STAMINA`, `TIME_PERIOD` |
| **Signal** | `snake_case` (lampau) | `bond_changed`, `order_completed`, `dialogue_ended` |
| **ID data** (karakter, flag, order) | `snake_case` (`StringName`) | `&"char_a"`, `&"b_knows_mom_job"` |

## Aset Art & Audio (`res://assets/`)

Gunakan pola `<kategori>_<nama>_<varian>.<ext>`, huruf kecil semua, tanpa spasi:

| Jenis Aset | Contoh |
| :--- | :--- |
| **Ekspresi karakter** | `char_a_mood_neutral.png`, `char_a_mood_sad.png` |
| **Ikon / UI** | `ui_icon_stamina.png`, `ui_phone_frame.png` |
| **Lingkungan / Jalan** | `env_road_straight_day.png`, `env_traffic_light.png` |
| **Musik (BGM)** | `bgm_riding_morning.ogg`, `bgm_home_night.ogg` |
| **Efek Suara (SFX)** | `sfx_chat_pop.wav`, `sfx_order_notif.wav`, `sfx_brake.wav` |

## Urutan Isi File `.gd`

```gdscript
class_name ContohScript
extends Node

signal sesuatu_berubah(nilai_baru: int)

enum Status { IDLE, ACTIVE }

const BATAS_MAKS: int = 100

@export var label: String = ""

var _nilai: int = 0

@onready var _tombol: Button = $Tombol

func _ready() -> void:
	pass

func lakukan_aksi() -> void:
	pass

func _helper_internal() -> void:
	pass
```

## Komentar

Nama file, lokasi folder, dan penamaan kode menjadi petunjuk utama fungsi script. Tambahkan komentar singkat hanya ketika benar-benar membantu: menandai bagian yang perlu perhatian khusus, dependensi yang tidak langsung terlihat, atau alur yang sulit dilacak jika dibaca mentah.

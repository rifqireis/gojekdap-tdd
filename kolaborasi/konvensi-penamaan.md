# Konvensi Penamaan

<p class="tdd-lead">Mengikuti standar resmi Godot 4 (sama seperti yang sudah dipakai di proyek Mekar) agar seluruh anggota tim mudah mencari dan meninjau file.</p>

## Kode GDScript & Node

| Elemen | Gaya Penulisan | Contoh |
| :--- | :--- | :--- |
| **Folder & nama file** (`.gd`, `.tscn`, `.tres`, `.dialogue`) | `snake_case` | `chat_bubble.tscn`, `story_service.gd`, `char_a.dialogue` |
| **Nama `class_name` & Node** | `PascalCase` | `ChatBubble`, `MoodDisplayComponent`, `OrderPin` |
| **Variabel & fungsi** | `snake_case` | `bond_level`, `current_stamina`, `set_flag()` |
| **Variabel / fungsi internal** | `_snake_case` | `_refresh_ui()`, `_active_tween` |
| **Konstanta & Enum** | `SCREAMING_SNAKE_CASE` | `MAX_STAMINA`, `TIME_PERIOD` |
| **Signal** | `snake_case` (bentuk lampau) | `bond_changed`, `order_completed`, `dialogue_ended` |
| **ID data** (karakter, flag, order) | `snake_case` (`StringName`) | `&"char_a"`, `&"b_knows_mom_job"` |

## Aset Art & Audio (`res://assets/`)

Gunakan pola `<kategori>_<nama>_<varian>.<ext>` dengan huruf kecil semua tanpa spasi:

| Jenis Aset | Contoh Nama File |
| :--- | :--- |
| **Ekspresi karakter** | `char_a_mood_neutral.png`, `char_a_mood_sad.png` |
| **Ikon / UI** | `ui_icon_stamina.png`, `ui_phone_frame.png` |
| **Lingkungan / Jalan** | `env_road_straight_day.png`, `env_traffic_light.png` |
| **Musik (BGM)** | `bgm_riding_morning.ogg`, `bgm_home_night.ogg` |
| **Efek Suara (SFX)** | `sfx_chat_pop.wav`, `sfx_order_notif.wav`, `sfx_brake.wav` |

## Urutan Elemen di Dalam File `.gd`

Agar setiap skrip mudah dibaca saat code review:

```gdscript
## Deskripsi singkat tujuan script.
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

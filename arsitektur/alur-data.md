# Alur Data (`Repository`, `Service`, `EventBus`, `Scene`)

<p class="tdd-lead">Gojekdap mengadaptasi pola Service dan Repository dari pengalaman tim di Roblox Studio ke pola idiomatik Godot 4: data dan logika bisnis tidak boleh bercampur dengan tampilan UI.</p>

## Empat Lapisan Komunikasi

| Lapisan | Peran di Gojekdap | Padanan Roblox | Lokasi Folder |
| :--- | :--- | :--- | :--- |
| **`Repository`** | Membaca dan menulis data statis (`.tres`) serta save file (`user://`). | DataStore / Module data | `core/repositories/` & `data/` |
| **`Service`** (Autoload) | Menyimpan state aktif dan menjalankan aturan bisnis tanpa referensi node UI. | Server/Client Service | `core/autoload/` |
| **`EventBus`** (Autoload) | Menyiarkan signal global agar antar fitur tidak saling bergantung langsung. | Remote/Bindable Event | `core/autoload/event_bus.gd` |
| **`Scene` / `Controller`** | Menampilkan visual, memainkan animasi, dan meneruskan input pemain ke `Service`. | UI / LocalScript Controller | `features/` & `ui/` |

## Diagram Alur Data

```mermaid
flowchart LR
    Repo["Repository & Data<br/>(.tres / JSON Save)"] <--> Svc["Service (Autoload)<br/>Logika & State"]
    Svc -->|"emit"| Bus["EventBus<br/>(Global Signals)"]
    Bus -->|"listen"| Scene["Scene / UI<br/>(features/*)"]
    Scene -->|"call method"| Svc
```

### Aturan Scene Tree: Call Down, Signal Up

- **Parent → Child (Call Down):** Parent boleh memanggil fungsi publik child secara langsung (`$ChatBubble.show_line(...)`).
- **Child → Parent (Signal Up):** Child dan `components/` dilarang memakai `get_parent()`. Wajib memakai `signal` agar tetap bisa dipasang di scene mana saja.
- **Antar fitur berbeda:** Gunakan `EventBus`, bukan referensi node silang antar folder `features/`.

## Daftar `Service` (Autoload) Inti

| Autoload | Tanggung Jawab | Contoh Fungsi / State |
| :--- | :--- | :--- |
| `EventBus` | Pusat sinyal global lintas sistem | `bond_changed`, `order_accepted`, `expression_changed`, `time_advanced` |
| `StoryService` | Progres cerita, `bond`, `story_flag`, `social_exp`, `route_completed_count` | `get_flag()`, `set_flag()`, `add_bond()` |
| `TimeService` | Jam, hari, periode (`PAGI`, `SIANG`, `SORE`, `MALAM`), dan jadwal side character | `advance_minutes()`, `get_period()` |
| `OrderService` | Generator dan filter pesanan ojol aktif sesuai jam atau flag | `get_available_orders()`, `accept_order()`, `complete_order()` |
| `EconomyService` | Uang, utang keluarga, tip, stamina saat ini dan maksimum | `spend_stamina()`, `add_money()`, `pay_debt()` |
| `NewsService` | Memilih berita pagi/malam berdasarkan story flag yang aktif | `refresh_daily_news()`, `get_unread_news()` |
| `SaveService` | Orkestrasi simpan/muat slot save melalui `SaveRepository` | `save_game(slot)`, `load_game(slot)` |
| `AudioService` | BGM, SFX, dan transisi suara | `play_sfx()`, `crossfade_bgm()` |
| `PlatformService` | Pembungkus Steamworks (`GodotSteam`) agar game tetap jalan tanpa Steam saat dev | `unlock_achievement()`, `is_steam_ready()` |

<details>
<summary>Contoh implementasi GDScript: EventBus &amp; StoryService</summary>

```gdscript
# res://core/autoload/event_bus.gd
extends Node

signal dialogue_started(character_id: StringName)
signal dialogue_ended(character_id: StringName)
signal expression_changed(character_id: StringName, mood: StringName)
signal bond_changed(character_id: StringName, new_value: int, delta: int)
signal story_flag_set(flag_name: StringName, value: Variant)
signal order_completed(order_id: StringName, reward_money: int)
signal time_period_changed(new_period: StringName)
```

```gdscript
# res://core/autoload/story_service.gd
extends Node

var bonds: Dictionary = {}
var flags: Dictionary = {}
var social_exp: int = 0
var route_completed_count: Dictionary = {}

func set_flag(flag_name: StringName, value: Variant = true) -> void:
	flags[flag_name] = value
	EventBus.story_flag_set.emit(flag_name, value)

func get_flag(flag_name: StringName, default_value: Variant = false) -> Variant:
	return flags.get(flag_name, default_value)

func add_bond(character_id: StringName, delta: int) -> void:
	var updated: int = int(bonds.get(character_id, 0)) + delta
	bonds[character_id] = updated
	EventBus.bond_changed.emit(character_id, updated, delta)
```

> Daftarkan semua nama flag penting di satu file konstanta (`StoryFlags`) untuk mencegah bug akibat salah ketik string di naskah maupun kode.

</details>

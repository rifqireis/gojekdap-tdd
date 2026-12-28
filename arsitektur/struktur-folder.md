# Struktur Folder (Arsitektur Hybrid)

<p class="tdd-lead">Scene dan script per fitur disimpan berdampingan agar mudah dikelola. Aset art dan naskah dipisah ke foldernya sendiri supaya tiap divisi tidak saling mengganggu.</p>

## Peta Direktori `res://`

```text
res://
├── addons/                     # Plugin pihak ketiga (dialogue_manager, godotsteam, dll.)
├── assets/                     # Zona Art & Audio (wajib Git LFS)
│   ├── art/
│   │   ├── characters/
│   │   ├── environment/
│   │   ├── vehicles/
│   │   └── ui/
│   ├── audio/
│   │   ├── bgm/
│   │   └── sfx/
│   └── fonts/
├── data/                       # Zona Writer & Designer (teks & Custom Resource .tres)
│   ├── dialogues/              # File .dialogue (npc_regular/, side_characters/)
│   ├── localization/           # File bahasa (.csv / .po) & glossary.md
│   ├── characters/             # CharacterProfile (.tres)
│   ├── orders/                 # OrderData (.tres)
│   └── news/                   # NewsEntryData (.tres)
├── core/                       # Fondasi bersama (Service, Repository, EventBus, Schema)
│   ├── autoload/               # event_bus.gd + *Service (Story, Time, Order, Economy, dll.)
│   ├── repositories/           # save_repository.gd + loader data statis
│   └── resources/              # Definisi class Custom Resource (tanpa logika UI)
├── components/                 # Komponen reusable (netral & plug-and-play)
│   ├── interactable/           # interactable_component.gd/.tscn
│   └── mood_display/           # controller ekspresi generik (spion, potret, dll.)
├── features/                   # Co-location: .tscn + .gd + helper lokal per fitur
│   ├── driving/                # Mekanik motor, jalur, lampu merah, skip/auto-drive
│   ├── mirror/                 # SubViewport & pantulan ekspresi MC/penumpang
│   ├── phone/                  # PhoneShell + app_ojol/, app_news/, app_social/
│   ├── dialogue/               # DialogueController + template ChatBubble reusable
│   └── daily_life/             # Rumah, kerja sampingan restoran, eksplorasi
├── ui/                         # Tema global (.tres) & komponen UI generik (button, popup)
└── project.godot
```

## Peran Tiap Lapisan

| Lapisan | Fungsi |
| :--- | :--- |
| **`features/`** | Satu fitur satu folder (`.tscn` dan `.gd` bersebelahan), kepemilikan Git jelas, mudah diubah atau dihapus. |
| **`assets/`** | Ruang khusus tim Art/Audio (Haekal) dan langsung tercakup Git LFS. |
| **`data/`** | Ruang khusus Game Writer (Kevin) untuk menulis file `.dialogue` tanpa membuka scene Godot. |
| **`core/` & `components/`** | Menjaga logika bersama tetap netral, reusable, dan terpisah dari tampilan fitur tertentu. |

## Aturan Dependensi

```mermaid
flowchart TB
    F["features/<br/>driving, phone, dialogue,<br/>mirror, daily_life"]
    U["ui/ (Tema & UI Generik)"]
    C["components/ (Plug-and-Play)"]
    D["data/ (.dialogue & .tres)"]
    CORE["core/<br/>EventBus, Services,<br/>Repositories, Resources"]

    F --> U
    F --> C
    F --> D
    F --> CORE
    U --> CORE
    C --> CORE
```

- **Satu arah:** `features/` boleh memanggil `core/`, `components/`, `data/`, dan `ui/`. Sebaliknya, `core/` dan `components/` tidak boleh mereferensikan isi `features/`.
- **Rule of Two:** buat kode di dalam `features/<nama>/` dulu. Saat fitur kedua butuh perilaku yang sama, bersihkan dependensinya, beri `@export`, `class_name`, dan `signal`, lalu pindahkan ke `components/` atau `ui/`.
- **Rename lewat Godot:** selalu pindah atau ganti nama file dari FileSystem dock Godot agar path dan UID tetap aman.

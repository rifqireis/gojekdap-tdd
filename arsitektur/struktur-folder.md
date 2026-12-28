# Struktur Folder (Arsitektur Hybrid)

<p class="tdd-lead">Gojekdap memadukan co-location per fitur (.tscn dan .gd satu folder seperti proyek Mekar), pemisahan zona Writer (<code>data/</code>) dan Art (<code>assets/</code>), serta lapisan bersama (<code>core/</code>, <code>components/</code>, <code>ui/</code>) agar kode tetap mudah dipakai ulang.</p>

## Peta Direktori `res://`

```text
res://
├── addons/                     # Plugin pihak ketiga (dialogue_manager, godotsteam, dll.)
├── assets/                     # Zona Art & Audio (wajib Git LFS) — aman untuk tim Haekal
│   ├── art/
│   │   ├── characters/
│   │   ├── environment/
│   │   ├── vehicles/
│   │   └── ui/
│   ├── audio/
│   │   ├── bgm/
│   │   └── sfx/
│   └── fonts/
├── data/                       # Zona Writer & Designer (file teks & Custom Resource .tres)
│   ├── dialogues/              # File .dialogue (npc_regular/, side_characters/) — Kevin
│   ├── characters/             # CharacterProfile (.tres)
│   ├── orders/                 # OrderData (.tres)
│   └── news/                   # NewsEntryData (.tres)
├── core/                       # Fondasi bersama (Service, Repository, EventBus, Schema)
│   ├── autoload/               # event_bus.gd + *Service (Story, Time, Order, Economy, dll.)
│   ├── repositories/           # save_repository.gd + loader data statis
│   └── resources/              # Definisi class Custom Resource (tanpa logika UI)
├── components/                 # Building block reusable (netral & plug-and-play)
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

## Alasan Pemisahan Lapisan

| Lapisan | Alasan |
| :--- | :--- |
| **`features/`** (co-location) | Satu fitur berada di satu folder (`.tscn` dan `.gd` berdampingan). Programmer tidak perlu melompat lintas folder, kepemilikan Git jelas, dan fitur mudah dihapus atau direfaktor. |
| **`assets/`** (terpisah) | Tim Art/Audio (Haekal) memiliki ruang kerja sendiri dan seluruh aset biner otomatis terlindungi Git LFS tanpa menyentuh scene atau script programmer. |
| **`data/`** (terpisah) | Game Writer (Kevin) menulis dan merevisi `.dialogue` tanpa membuka scene Godot atau memicu konflik `.tscn`. |
| **`core/` & `components/`** | Menjaga kode bersama tetap bersih, reusable, dan terpisah dari tampilan spesifik. |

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

- **Dependensi satu arah.** `features/` boleh memakai `core/`, `components/`, `data/`, dan `ui/`. Sebaliknya, `core/` dan `components/` dilarang memanggil atau mereferensikan isi `features/`.
- **Rule of Two (kapan menjadi reusable).** Saat fitur dibuat pertama kali, simpan di dalam `features/<nama>/`. Begitu fitur kedua membutuhkan perilaku yang sama, lepaskan dependensi khususnya, tambahkan `@export`, `class_name`, dan `signal`, lalu pindahkan ke `components/` atau `ui/`.
- **Pindah file dari Godot.** Selalu lakukan rename atau move lewat FileSystem dock di dalam Godot, bukan File Explorer/Finder, agar referensi path dan UID tetap utuh.

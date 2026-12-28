# Steam & Target Performa

<p class="tdd-lead">Target performa pemain masih menunggu rapat tim. Integrasi Steam disiapkan memakai GodotSteam (GDExtension) dengan fallback aman saat dev.</p>

## Target Performa (Spesifikasi Minimum Pemain)

| Metrik | Target | Status |
| :--- | :--- | :--- |
| **Spesifikasi Minimum CPU / GPU / RAM** | - | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum |
| **Target Frame Rate (FPS)** | - | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum |
| **Resolusi Dasar** | - | <span class="tdd-badge-tbd">TBD</span> Menunggu finalisasi arah visual CD |
| **Batas RAM / Ukuran Build** | - | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum |

> Pengujian lokal tim memakai laptop rata-rata Intel Core i5-1335U (integrated graphics), cukup sebagai gambaran awal performa pada perangkat non-gaming.

## Integrasi Steam (`GodotSteam`)

- Memakai **GodotSteam (GDExtension)** agar tetap menggunakan export template resmi Godot 4.
- Target build export:
  - **Windows Desktop (`x86_64`)** sebagai target utama: sertakan `steam_api64.dll` dan binary GDExtension. Pengguna Linux dijalankan lewat Steam Proton sehingga tidak perlu build Linux native terpisah.
  - **macOS (opsional):** dapat ditambahkan bila tim memutuskan memperluas pasar.
- Semua panggilan API `Steam` wajib melewati `core/autoload/platform_service.gd`. Saat testing lokal tanpa Steam client aktif, `PlatformService` melakukan fallback aman agar game tidak crash.
- Achievement, Cloud Save, dan Trading Cards dibahas saat mendekati *vertical slice*.

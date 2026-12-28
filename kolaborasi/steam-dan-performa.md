# Kesiapan Steam & Target Performa

<p class="tdd-lead">Spesifikasi minimum pemain masih menunggu rapat tim; fondasi integrasi Steam memakai GodotSteam (GDExtension) yang dibungkus aman agar pengembangan lokal tetap lancar.</p>

## Target Performa (Spesifikasi Minimum Pemain)

| Metrik | Target | Status |
| :--- | :--- | :--- |
| **Spesifikasi Minimum CPU / GPU / RAM** | — | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum |
| **Target Frame Rate (FPS)** | — | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum |
| **Resolusi Dasar** | — | <span class="tdd-badge-tbd">TBD</span> Menunggu finalisasi arah visual CD |
| **Batas RAM / Ukuran Build** | — | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum |

> Catatan internal: keempat programmer saat ini memakai laptop rata-rata Intel Core i5-1335U (integrated graphics), sehingga pengujian lokal otomatis memberi gambaran awal kinerja pada perangkat non-gaming.

## Kesiapan Rilis Steam (`GodotSteam`)

- **Implementasi:** GodotSteam (GDExtension) agar tim tetap memakai export template resmi Godot 4 tanpa mengompilasi engine dari source.
- **Target Build Export:**
  - Windows Desktop (`x86_64`) — sertakan `steam_api64.dll` dan binary GDExtension.
  - Linux (`x86_64`) — sertakan `libsteam_api.so` dan `libgodotsteam.so`.
- **Aturan Wajib:** Seluruh panggilan ke API `Steam` melewati `core/autoload/platform_service.gd`. Saat testing lokal tanpa Steam client aktif (atau tanpa `steam_appid.txt`), `PlatformService` melakukan fallback aman tanpa membuat game crash.
- **Integrasi lanjutan** (Steam Achievements, Cloud Save, Trading Cards): dibahas saat mendekati *vertical slice* atau halaman toko Steam.

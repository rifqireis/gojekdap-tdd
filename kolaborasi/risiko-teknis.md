# Risiko Teknis & Ritme Kerja

<p class="tdd-lead">Daftar risiko teknis utama beserta mitigasinya, serta ritme Scrum yang menyesuaikan jadwal kuliah tim.</p>

## Risiko Teknis & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| **Arah visual (2D / 2.5D / 3D) belum final** | Potensi bongkar ulang aset | Pisahkan logika `Service` dari node visual; pakai `SubViewport` untuk spion. |
| **Konflik `.tscn` & `project.godot`** | Progres tim melambat | Pecah scene per fitur, kabari sebelum edit `project.godot`, samakan versi patch Godot 4. |
| **Salah ketik `story_flag` / ID karakter** | Cabang cerita atau berita gagal jalan | Daftarkan semua ID dan flag di konstanta `StoryFlags`. |
| **Fokus pemain terbagi (spion vs teks)** | Dialog terasa terburu-buru | Kurangi tuntutan kontrol motor saat pilihan muncul; beri skip untuk rute NPC biasa. |
| **Repo membengkak karena aset besar** | Clone lambat bagi tim | Wajibkan Git LFS sejak commit pertama untuk `assets/`. |
| **Crash tanpa Steam client** | Menghambat testing harian | Bungkus `GodotSteam` di `PlatformService` dengan fallback aman. |

## Ritme Scrum Studio

| Periode | Durasi Sprint | Ritme Rapat |
| :--- | :--- | :--- |
| **Libur kuliah** | 1 minggu | 1× rapat per minggu (review/planning) |
| **Masuk kuliah** | 2 minggu | 1× rapat koordinasi per minggu |

- **PIC adaptasi ritme libur vs kuliah:** <span class="tdd-badge-tbd">TBD</span> Menunggu kejelasan pembagian antar director.
- TDD diperbarui hanya saat ada keputusan arsitektur atau konvensi baru (lihat [Indeks ADR](/adr/)).

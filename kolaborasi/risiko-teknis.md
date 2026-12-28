# Risiko Teknis & Ritme Kerja

<p class="tdd-lead">Ringkasan risiko teknis yang sudah teridentifikasi beserta mitigasinya, serta ritme Scrum yang disesuaikan dengan kalender akademik tim.</p>

## Daftar Risiko Teknis & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| **Arah visual (2D vs 2.5D/3D) belum dikunci** | Risiko bongkar ulang aset/tampilan | Pisahkan logika `Service` & `StoryService` dari visual; gunakan `SubViewport` untuk spion agar tetap kompatibel di kedua pendekatan. |
| **Konflik merge `.tscn` & `project.godot`** | Progres 4 programmer terhambat | Pecah scene per fitur (`features/`), larang edit paralel `project.godot`, samakan versi patch Godot 4. |
| **Typo `story_flag` / ID karakter lintas naskah** | Cabang cerita atau berita gagal terpicu | Daftarkan semua ID dan flag di satu konstanta terpusat (`StoryFlags`) dengan ID `snake_case` permanen. |
| **Kompleksitas ekspresi spion + dialog berjalan** | Pemain sulit membagi fokus antara jalan & teks | Kurangi tuntutan kontrol berkendara saat pilihan dialog muncul; beri opsi skip/auto-drive untuk rute NPC biasa. |
| **Repositori membengkak akibat aset Art/Audio** | Clone lambat bagi tim | Wajibkan Git LFS sejak commit pertama untuk folder `assets/`. |
| **Game crash tanpa Steam client** | Menghambat testing harian | Bungkus semua panggilan `GodotSteam` di dalam `PlatformService` dengan fallback aman. |

## Ritme Scrum Studio

Green Pendap Studio menjalankan alur Scrum (Agile) yang menyesuaikan jadwal kuliah:

| Periode | Durasi Sprint | Ritme Rapat |
| :--- | :--- | :--- |
| **Libur kuliah** | 1 minggu | 1× rapat per minggu (review/planning) |
| **Masuk kuliah** | 2 minggu | 1× rapat koordinasi per minggu (total tetap 1×/minggu) |

- **PIC pengelolaan adaptasi ritme libur vs kuliah:** <span class="tdd-badge-tbd">TBD</span> Menunggu kejelasan pembagian antar director.
- **Hubungan dengan TDD:** TDD tidak diperbarui setiap sprint. Perubahan hanya ditulis ketika ada keputusan arsitektur atau konvensi baru yang disepakati bersama (lihat [Indeks ADR](/adr/)).

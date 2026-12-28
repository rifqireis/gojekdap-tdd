# Mekanik Kunci & Save/Load

<p class="tdd-lead"><span class="tdd-badge-tbd">Draft</span> Detail visual dan gameplay menunggu finalisasi Creative Director (2D / 2.5D / 3D ringan). Halaman ini mengunci pendekatan teknis yang tetap aman dipakai apa pun arah visual akhirnya.</p>

## Spion Motor Real-Time (`features/mirror/`)

Saat mengantar penumpang, kedua spion memperlihatkan ekspresi MC dan penumpang selama perjalanan berlangsung.

- **Pendekatan:** Gunakan `SubViewport` yang terhubung ke tekstur spion (`ViewportTexture`).
- **Kompatibilitas:** Bekerja baik pada visual 2D berlapis, 2.5D, maupun 3D ringan.
- **Alur ekspresi:** `DialogueController` memancarkan `EventBus.expression_changed(character_id, mood)`, lalu `MoodDisplayComponent` di dalam spion mengganti sprite atau animasi ekspresi sesuai tag `mood`.

## UI Smartphone Diegetik (`features/phone/`)

Ponsel menjadi pusat aktivitas: peta pesanan ojol, berita pagi/malam, dan media sosial (*doomscrolling*).

- **Pendekatan:** Satu container utama `PhoneShell` yang mengelola tumpukan scene aplikasi kecil:
  - `app_ojol/` — peta, indikator pesanan, detail hadiah (uang, social EXP, stamina).
  - `app_news/` — feed berita yang diperbarui `NewsService` setiap pagi dan malam.
  - `app_social/` — aktivitas santai dan *doomscrolling*.
- **Aturan:** Setiap aplikasi berupa scene terpisah yang hanya membaca data dari `Service` terkait dan tidak langsung mengubah uang atau waktu sendiri.

## Sistem Skip / Auto-Drive (`features/driving/`)

Pesanan NPC biasa yang rutenya sudah sering diselesaikan dapat dipercepat agar tidak terasa berulang.

- **Data pelacak:** `StoryService.route_completed_count[route_id]`.
- **Aturan bisnis:**
  - Jika `is_side_character == true`, tombol skip dinonaktifkan agar cerita tidak terlewat.
  - Jika `is_side_character == false` dan jumlah penyelesaian mencapai ambang batas, tampilkan opsi Fast-Forward yang langsung menghitung uang, social EXP, stamina, dan waktu maju.
- **Jeda dialog:** Saat pilihan jawaban dialog muncul, laju dan tuntutan kontrol berkendara diturunkan sementara supaya pemain fokus membaca.

## Strategi Save / Load (`SaveRepository`)

- **Format:** JSON di `user://save_slot_<n>.json` agar mudah dibaca dan di-debug selama pengembangan.
- **Wajib `schema_version`:** Setiap file save menyimpan versi skema agar save pemain lama tetap bisa dimigrasi ketika struktur data berubah.
- **Data yang disimpan:** `day`, `time_minutes`, `money`, `debt`, `stamina`, `max_stamina`, `social_exp`, `bonds`, `flags`, `route_completed_count`, `read_news_ids`, dan `active_orders`.

<details>
<summary>Contoh struktur JSON save file</summary>

```json
{
  "schema_version": 1,
  "saved_at": "2026-12-28T17:30:00",
  "time": { "day": 3, "minutes": 540 },
  "economy": { "money": 125000, "debt": 4500000, "stamina": 70, "max_stamina": 100 },
  "story": {
    "social_exp": 45,
    "bonds": { "char_a": 2, "char_b": 0 },
    "flags": { "b_knows_mom_job": false },
    "route_completed_count": { "npc_pasar_baru": 3 }
  },
  "news": { "read_ids": ["news_day1_morning"] }
}
```

</details>

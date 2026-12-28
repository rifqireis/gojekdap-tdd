# Mekanik Kunci & Save/Load

<p class="tdd-lead"><span class="tdd-badge-tbd">Draft</span> Detail visual menunggu finalisasi Creative Director (2D / 2.5D / 3D ringan). Pendekatan di halaman ini tetap aman dipakai apa pun arah visual akhirnya.</p>

## Spion Motor Real-Time (`features/mirror/`)

Kedua spion menampilkan ekspresi MC dan penumpang selama perjalanan.

- Gunakan `SubViewport` yang dihubungkan ke tekstur spion (`ViewportTexture`).
- Tetap cocok untuk visual 2D berlapis, 2.5D, maupun 3D ringan.
- `DialogueController` memancarkan `EventBus.expression_changed(character_id, mood)`, lalu `MoodDisplayComponent` di spion mengganti ekspresi sesuai tag `mood`.

## UI Smartphone (`features/phone/`)

Satu container `PhoneShell` mengatur tiga scene aplikasi terpisah:

- `app_ojol/`: peta pesanan, pilihan order, detail hadiah (uang, social EXP, stamina).
- `app_news/`: feed berita yang diperbarui `NewsService` tiap pagi dan malam.
- `app_social/`: aktivitas santai dan *doomscrolling*.

Setiap aplikasi hanya membaca data dari `Service` terkait dan tidak mengubah state uang atau waktu secara langsung.

## Skip / Auto-Drive (`features/driving/`)

Pesanan NPC biasa yang rutenya sering selesai bisa dipercepat supaya tidak terasa berulang.

- Jumlah penyelesaian rute dicatat di `StoryService.route_completed_count[route_id]`.
- Jika `is_side_character == true`, tombol skip mati agar momen cerita tidak terlewat.
- Jika `is_side_character == false` dan sudah melewati ambang batas, opsi Fast-Forward langsung menghitung uang, social EXP, stamina, dan waktu maju.
- Saat pilihan dialog muncul, laju dan tuntutan kontrol motor diturunkan sementara.

## Save / Load (`SaveRepository`)

- Format **JSON** di `user://save_slot_<n>.json` agar mudah dicek saat debugging.
- Field wajib `schema_version` untuk menjaga kompatibilitas jika struktur save berubah nanti.
- Data tersimpan: `day`, `time_minutes`, `money`, `debt`, `stamina`, `max_stamina`, `social_exp`, `bonds`, `flags`, `route_completed_count`, `read_news_ids`, dan `active_orders`.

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

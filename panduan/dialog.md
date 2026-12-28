# Panduan: Dialog & `ChatBubble`

<div class="tdd-lead">

Menggunakan Dialogue Manager (Nathan Hoad) dan template `ChatBubble` kustom ([ADR-002](/adr/002-tool-dialog)). Naskah ditulis dalam file teks murni agar tim cerita dapat bekerja terpisah dari kode.

</div>

## Pembagian Kerja

| Peran | Fokus Kerja | Tidak Perlu Disentuh |
| :--- | :--- | :--- |
| **Game Writer (Kevin)** | Naskah, cabang cerita, syarat `bond`, tag `# mood:` di `res://data/dialogues/*.dialogue`. | Scene `.tscn`, GDScript, UI. |
| **Art Director (Haekal)** | Ekspresi penumpang (spion) dan visual chat bubble di `res://assets/art/`. | Logika percabangan dan flag. |
| **Programmer** | `DialogueController`, template `ChatBubble`, koneksi ke `StoryService` dan `EventBus`. | Mengetik ulang seluruh dialog di kode. |

## Alur Sistem

```mermaid
flowchart LR
    A["File .dialogue<br/>(data/dialogues/)"] --> B["DialogueController<br/>(features/dialogue/)"]
    B --> C["Template ChatBubble<br/>(kiri: penumpang / kanan: MC)"]
    B --> D["EventBus.expression_changed"]
    D --> E["Spion Motor<br/>(features/mirror/)"]
    B --> F["StoryService<br/>(bond, flag, social_exp)"]
    F --> G["NewsService<br/>(berita pagi/malam)"]
    F --> H["OrderService<br/>(jadwal penumpang khusus)"]
```

**Contoh kasus:** jika pemain memberi tahu Karakter B bahwa MC hendak menjemput ibu Karakter A di tempat karaoke, naskah memanggil `StoryService.set_flag(&"b_knows_mom_job", true)`. Keesokan harinya `OrderService` dan `NewsService` membaca flag itu sehingga dialog A berubah menjadi *silent treatment* dan cabang cerita mengikuti skor `bond_a`.

## Kontrak ID & Tag

| Elemen | Format / Contoh | Keterangan |
| :--- | :--- | :--- |
| `character_id` | `char_a`, `char_b`, `mom_a`, `father` | ID unik tetap; jangan diganti setelah dipakai di naskah. |
| `mood` tag | `# mood: neutral` / `# mood: smirk` | Mengikuti [Standar Nama Mood](/panduan/animator#nama-animasi-mood-tag). |
| `story_flag` | `b_knows_mom_job` | `snake_case`, wajib terdaftar di konstanta `StoryFlags`. |
| NPC biasa | `data/dialogues/npc_regular/` | Dialog singkat penambah `social_exp`. |
| Side character | `data/dialogues/side_characters/` | Satu file per karakter atau bab. |

## Template Naskah (`.dialogue`)

<details>
<summary>Contoh naskah .dialogue</summary>

```text
~ char_b_dropoff
# mood: neutral
B: Eh bang, habis ini mau ke mana lagi?
- Mau istirahat dulu di rumah.
	=> b_neutral_reply
- Mau jemput ibunya A di tempat karaoke.
	do StoryService.set_flag(&"b_knows_mom_job", true)
	# mood: smirk
	B: Oh... di situ toh. Ya udah, hati-hati bang.
	=> END

~ b_neutral_reply
# mood: neutral
B: Sip deh bang, makasih udah nganterin.
=> END
```

> Pisahkan satu file `.dialogue` per karakter atau rute agar perubahan mudah ditinjau di Git.

</details>

## Checklist Template `ChatBubble`

- Dua arah tampilan: penumpang (kiri) dan MC (kanan).
- Ukuran bubble menyesuaikan panjang teks otomatis (*auto-wrap*).
- Tombol pilihan jawaban tidak menutupi spion maupun jalan utama.
- Saat pilihan aktif, kontrol berkendara diperlambat sementara.
- Untuk dukungan multi-bahasa (ID statis `[ID:...]` dan ekspor CSV/PO), ikuti [Panduan Lokalisasi](/panduan/lokalisasi).

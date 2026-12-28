# Panduan: Dialog & `ChatBubble`

<div class="tdd-lead">

Dikunci menggunakan Dialogue Manager (Nathan Hoad) dan template `ChatBubble` kustom buatan tim ([ADR-002](/adr/002-tool-dialog)). Naskah disimpan sebagai file teks murni agar Game Writer dapat bekerja mandiri.

</div>

## Pemisahan Wilayah Kerja

| Peran | Wilayah Kerja | Yang Tidak Disentuh |
| :--- | :--- | :--- |
| **Game Writer (Kevin)** | Menulis naskah, cabang cerita, syarat `bond`, dan tag `# mood:` di `res://data/dialogues/*.dialogue`. | Scene `.tscn`, GDScript, UI. |
| **Art Director (Haekal)** | Ekspresi penumpang (untuk spion) dan styling visual chat bubble di `res://assets/art/`. | Logika percabangan dan penyimpanan flag. |
| **Programmer** | `DialogueController`, template reusable `ChatBubble`, dan koneksi ke `StoryService` serta `EventBus`. | Mengetik ulang seluruh dialog di dalam kode. |

## Gambaran Alur Sistem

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

**Contoh kasus Gojekdap:** Jika pemain memberi tahu Karakter B bahwa MC hendak menjemput ibu Karakter A di tempat karaoke, naskah memanggil `StoryService.set_flag(&"b_knows_mom_job", true)`. Keesokan harinya `OrderService` dan `NewsService` membaca flag tersebut sehingga dialog A berubah menjadi *silent treatment* dan cabang cerita mengikuti skor `bond_a`.

## Kontrak ID & Tag Wajib

| Elemen | Format / Contoh | Keterangan |
| :--- | :--- | :--- |
| `character_id` | `char_a`, `char_b`, `mom_a`, `father` | ID unik permanen; jangan diubah setelah dipakai di naskah. |
| `mood` tag | `# mood: neutral` / `# mood: smirk` | Mengikuti [Standar Nama Mood](/panduan/animator#standar-nama-animasi-mood-tag). |
| `story_flag` | `b_knows_mom_job` | Gunakan `snake_case` dan daftarkan di konstanta `StoryFlags`. |
| NPC biasa | `data/dialogues/npc_regular/` | Dialog ringan penambah `social_exp`. |
| Side character | `data/dialogues/side_characters/` | Satu file per karakter atau bab cerita. |

## Template Penulisan Naskah (`.dialogue`)

<details>
<summary>Contoh naskah .dialogue untuk Game Writer</summary>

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

> Gunakan satu file `.dialogue` per karakter atau rute agar mudah direview di Git dan tidak saling bertumpuk saat mengedit.

</details>

## Checklist Template `ChatBubble` Reusable

- Mendukung minimal dua arah tampilan: penumpang (kiri) dan MC (kanan).
- Tinggi dan lebar bubble menyesuaikan panjang teks otomatis (*auto-wrap*, tanpa teks keluar kotak).
- Tombol pilihan jawaban muncul di area terpisah yang tidak menutupi spion atau pandangan jalan utama.
- Saat pilihan dialog aktif, `DialogueController` mengirim sinyal untuk memperlambat atau menjeda tuntutan kontrol berkendara.

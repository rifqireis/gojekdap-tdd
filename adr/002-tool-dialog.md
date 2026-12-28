# ADR-002: Tool Dialog (Dialogue Manager + ChatBubble Kustom)

<p class="tdd-lead">Status: <strong>Accepted</strong> · 28 Desember 2026 · Technical Director: Rifqi Reis Ramadhan.</p>

## Konteks

Dialog Gojekdap tampil sebagai gelembung percakapan (*chat bubble*), terhubung ke sistem bond, `story_flag`, social EXP, ekspresi spion real-time, dan berita harian. Game Writer (Kevin) juga perlu menulis dan merevisi cabang cerita secara mandiri tanpa memicu konflik Git di scene programmer.

## Keputusan

Menggunakan plugin **Dialogue Manager** (Nathan Hoad) untuk naskah `.dialogue` berbasis teks murni, dipadukan dengan template UI **`ChatBubble` kustom** reusable buatan tim.

## Perbandingan Kandidat

| Opsi | Pertimbangan | Status |
| :--- | :--- | :--- |
| **Dialogue Manager** | File teks `.dialogue` bersih di Git, ringan, *stateless*, integrasi GDScript mudah, bebas merancang UI chat bubble sendiri. | **Dipilih** |
| **Dialogic 2** | Fokus editor visual dan preset VN bawaan; file lebih berat dan lebih rawan konflik Git untuk multi-penulis. | Ditolak |
| **Ink** | Kuat untuk narasi kompleks, tetapi jembatan integrasi ke Godot 4 menambah beban perawatan. | Ditolak |

## Konsekuensi

- **Positif:** batas kerja Writer dan Programmer bersih, diff Git mudah dibaca, UI chat bubble fleksibel.
- **Kompromi:** perlu membangun satu template `ChatBubble` reusable di awal (lihat [Dialog & ChatBubble](/panduan/dialog)).
- **Tindak lanjut:** sepakati daftar `character_id` dan tag `# mood:` bersama Game Writer dan Art Director.

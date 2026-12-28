# ADR-002: Tool & Pipeline Dialog — Dialogue Manager + ChatBubble Kustom

<p class="tdd-lead">Status: <strong>Accepted</strong> · 28 Desember 2026 · Pengambil keputusan: Technical Director (Rifqi Reis Ramadhan).</p>

## Konteks

Percakapan di Gojekdap harus tampil dalam bentuk gelembung percakapan (*chat bubble*), terhubung erat dengan sistem bond, `story_flag`, social EXP, ekspresi spion real-time, serta berita harian. Selain itu, Game Writer (Kevin) harus dapat menulis dan merevisi cabang cerita secara mandiri tanpa menimbulkan konflik Git di scene programmer.

## Keputusan

Menggunakan plugin **Dialogue Manager** (Nathan Hoad) untuk pengelolaan naskah `.dialogue` berbasis teks murni, dipadukan dengan **template UI `ChatBubble` kustom reusable** buatan tim sendiri.

## Perbandingan Singkat

| Opsi | Alasan | Status |
| :--- | :--- | :--- |
| **Dialogue Manager** | File teks `.dialogue` bersih di Git, ringan, *stateless*, integrasi GDScript mulus, bebas merancang UI chat bubble sendiri. | **Dipilih** |
| **Dialogic 2** | Fokus editor visual dan preset VN bawaan; file lebih berat dan lebih rawan konflik Git untuk multi-penulis. | Ditolak |
| **Ink** | Sangat kuat untuk narasi kompleks, tetapi *bridge* ke Godot 4 menambah kompleksitas perawatan. | Ditolak |

## Konsekuensi

- **Positif:** Pemisahan kerja Writer vs Programmer bersih; diff Git mudah dibaca; UI chat bubble bebas disesuaikan dengan identitas visual Gojekdap.
- **Kompromi:** Tim perlu membangun satu template `ChatBubble` reusable di awal (lihat [Dialog & ChatBubble](/panduan/dialog)).
- **Tindak lanjut:** Sepakati daftar `character_id` dan tag `# mood:` bersama Game Writer dan Art Director.

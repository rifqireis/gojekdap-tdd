# ADR-001: Pemilihan Game Engine — Godot 4 (GDScript)

<p class="tdd-lead">Status: <strong>Accepted</strong> · 28 Desember 2026 · Pengambil keputusan: Technical Director (Rifqi Reis Ramadhan).</p>

## Konteks

Green Pendap Studio berpindah dari Roblox Studio ke game PC (Steam) bertema narasi bercabang, *roleplay*, dan simulasi harian pengemudi ojek online (Gojekdap). Tim beranggotakan 4 programmer dengan laptop rata-rata Intel Core i5-1335U, sementara arah visual final (2D vs 2.5D/3D ringan) masih menunggu finalisasi Creative Director.

## Keputusan

Mengunci **Godot 4** dengan bahasa utama **GDScript**.

## Perbandingan Singkat Kandidat

| Engine | Pertimbangan Utama | Status |
| :--- | :--- | :--- |
| **Godot 4** | Native 2D + fleksibel 2.5D/3D (`SubViewport`), ringan di i5-1335U, gratis (MIT), GDScript mudah dari Luau, file teks ramah Git. | **Dipilih** |
| **Unity (6)** | Sangat matang & ekosistem besar, tetapi editor jauh lebih berat untuk i5-1335U dan kurva belajar C# lebih tinggi. | Cadangan |
| **RPG Maker MZ** | Sulit untuk mekanik kustom (spion, driving, UI HP) dan file JSON besar rawan konflik merge di Git. | Ditolak |
| **Unreal Engine 5** | Terlalu berat untuk 2D/2.5D dan spesifikasi hardware tim. | Ditolak |
| **GameMaker / Ren'Py / Construct** | Kurang fleksibel untuk kombinasi narasi + driving + kemungkinan 2.5D/3D serta kolaborasi tim. | Ditolak |
| **Roblox Studio** | Terikat platform dan tema dewasa/realis Gojekdap (LC, pinjol, judol, *bullying*) berisiko tinggi terkena moderasi. | Ditolak |

## Konsekuensi

- **Positif:** Ringan, bebas royalti untuk rilis Steam, selaras dengan pengalaman tim sebelumnya di Godot dan Roblox (Luau).
- **Kompromi:** Ekosistem aset komersial lebih kecil dari Unity dan porting konsol (jika suatu saat dibutuhkan) memerlukan layanan pihak ketiga.
- **Tindak lanjut:** Seragamkan versi patch Godot 4 yang persis sama di komputer keempat programmer.

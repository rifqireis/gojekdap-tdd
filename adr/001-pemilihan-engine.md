# ADR-001: Pemilihan Game Engine (Godot 4 & GDScript)

<p class="tdd-lead">Status: <strong>Accepted</strong> · 28 Desember 2026 · Technical Director: Rifqi Reis Ramadhan.</p>

## Konteks

Gojekdap adalah game PC (Steam) bertema narasi bercabang, *roleplay*, dan simulasi harian pengemudi ojek online dengan 4 programmer (laptop rata-rata Intel Core i5-1335U). Arah visual final (2D / 2.5D / 3D ringan) masih menunggu finalisasi Creative Director.

## Keputusan

Menggunakan **Godot 4** dengan bahasa utama **GDScript**.

## Perbandingan Kandidat

| Engine | Pertimbangan Utama | Status |
| :--- | :--- | :--- |
| **Godot 4** | Native 2D dan fleksibel untuk 2.5D/3D (`SubViewport`), ringan di i5-1335U, gratis (MIT), GDScript ringkas, file teks ramah Git. | **Dipilih** |
| **Unity (6)** | Ekosistem besar dan matang, tetapi editor lebih berat untuk i5-1335U dan kurva belajar C# lebih tinggi. | Cadangan |
| **RPG Maker MZ** | Kurang cocok untuk mekanik kustom (spion, berkendara, UI HP) dan file JSON besar rawan konflik Git. | Ditolak |
| **Unreal Engine 5** | Terlalu berat untuk skala 2D/2.5D dan spesifikasi hardware tim. | Ditolak |
| **GameMaker / Ren'Py / Construct** | Kurang fleksibel untuk gabungan narasi, berkendara, kemungkinan 2.5D/3D, serta kerja tim. | Ditolak |

## Konsekuensi

- **Positif:** ringan, bebas royalti untuk rilis Steam, format file teks ramah Git.
- **Kompromi:** ekosistem aset komersial lebih kecil dibanding Unity dan porting konsol memerlukan layanan pihak ketiga.
- **Tindak lanjut:** seragamkan versi patch Godot 4 di komputer keempat programmer.

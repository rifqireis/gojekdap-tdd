---
layout: doc
outline: false
---

# Technical Design Document: Gojekdap

<p class="tdd-lead">Dokumen fondasi teknis Green Pendap Studio untuk proyek Gojekdap (Godot 4). Isinya diperbarui hanya ketika ada keputusan baru yang disepakati tim. Versi Markdown ringkas dan lengkap tersedia di menu Downloads.</p>

## Ringkasan Proyek

| Item | Nilai |
| :--- | :--- |
| **Studio** | Green Pendap Studio |
| **Engine & Bahasa** | Godot 4 (GDScript), lihat [ADR-001](/adr/001-pemilihan-engine) |
| **Tool Dialog** | Dialogue Manager + template `ChatBubble` kustom, lihat [ADR-002](/adr/002-tool-dialog) |
| **Platform Rilis** | PC (Steam): Windows (`x86_64`), macOS opsional |
| **Tim Programmer** | 4 orang (rata-rata Intel Core i5-1335U) |
| **Arah Visual Final** | <span class="tdd-badge-tbd">TBD</span> Menunggu finalisasi Creative Director (2D / 2.5D / 3D ringan) |
| **Spesifikasi Minimum** | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum pemain |

## Panduan Mulai Baca

| Peran | Halaman Utama |
| :--- | :--- |
| **Creative Director (Zora)** | [TDD Ringkas](/tdd-ringkas), [Mekanik Kunci & Save](/arsitektur/mekanik-kunci), [Risiko & Ritme](/kolaborasi/risiko-teknis) |
| **Game Writer (Kevin)** | [TDD Ringkas](/tdd-ringkas), [Dialog & ChatBubble](/panduan/dialog) |
| **Art Director (Haekal)** | [TDD Ringkas](/tdd-ringkas), [Konvensi Penamaan](/kolaborasi/konvensi-penamaan), [Git, LFS & DoD](/kolaborasi/git-dan-asset) |
| **Programmer (Rifqi & Tim)** | Seluruh bab **Arsitektur**, **Panduan**, dan **Kolaborasi** |

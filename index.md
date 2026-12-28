---
layout: doc
outline: false
---

<div class="tdd-cover">

![Ilustrasi sampul Gojekdap Technical Design Document — Green Pendap Studio](/gojekdap-cover.svg)

</div>

# Technical Design Document — Gojekdap

<p class="tdd-lead">Kesepakatan fondasi teknis Green Pendap Studio untuk proyek Gojekdap (Godot 4). Website ini adalah sumber utama dan hanya diperbarui ketika ada keputusan arsitektur atau konvensi baru; PDF berfungsi sebagai snapshot eksternal.</p>

## Ringkasan Proyek

| Item | Nilai |
| :--- | :--- |
| **Studio** | Green Pendap Studio |
| **Engine & Bahasa** | Godot 4 (GDScript) — [ADR-001](/adr/001-pemilihan-engine) |
| **Tool Dialog** | Dialogue Manager + template `ChatBubble` kustom — [ADR-002](/adr/002-tool-dialog) |
| **Platform Rilis** | PC (Steam) — Windows & Linux (`x86_64`) |
| **Tim Programmer** | 4 orang (spesifikasi rata-rata Intel Core i5-1335U) |
| **Arah Visual Final** | <span class="tdd-badge-tbd">TBD</span> Menunggu finalisasi Creative Director (2D / 2.5D / 3D ringan) |
| **Spesifikasi Minimum** | <span class="tdd-badge-tbd">TBD</span> Menunggu rapat spesifikasi minimum pemain |

## Panduan Mulai Baca

| Peran | Halaman Utama |
| :--- | :--- |
| **Creative Director (Zora)** | [TDD Lite](/tdd-lite), [Mekanik Kunci & Save](/arsitektur/mekanik-kunci), [Risiko & Ritme](/kolaborasi/risiko-teknis) |
| **Game Writer (Kevin)** | [TDD Lite](/tdd-lite), [Dialog & ChatBubble](/panduan/dialog) |
| **Art Director (Haekal)** | [TDD Lite](/tdd-lite), [Konvensi Penamaan](/kolaborasi/konvensi-penamaan), [Git, LFS & DoD](/kolaborasi/git-dan-asset) |
| **Programmer (Rifqi & Tim)** | Seluruh bab **Arsitektur**, **Panduan**, dan **Kolaborasi** |

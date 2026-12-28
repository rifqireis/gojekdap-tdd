# Git, Git LFS, & Definition of Done

<p class="tdd-lead">Alur branching sederhana, perlindungan aset biner sejak commit pertama dengan Git LFS, dan tiga aturan anti-konflik khusus Godot 4.</p>

## Strategi Branching Git

```text
main         ← Selalu stabil & playable (rilis / demo / akhir milestone)
 └── dev     ← Branch integrasi harian/sprint
      ├── feat/driving-lane
      ├── feat/phone-news-app
      ├── fix/bubble-overflow
      └── narrative/char-a-draft
```

- **Aturan Merge:** Tidak ada push langsung ke `main`. Semua perubahan masuk melalui Pull Request (PR) ke `dev` dengan minimal 1 review programmer lain.
- **Format Commit:** `feat:`, `fix:`, `refactor:`, `art:`, `narrative:`, `docs:`.

## Git LFS (Wajib untuk Aset Biner)

File besar wajib di-track oleh Git LFS agar repositori tetap ringan dan cepat di-clone oleh seluruh anggota tim.

```txt
# Contoh .gitattributes di root repositori Godot
*.png filter=lfs diff=lfs merge=lfs -text
*.aseprite filter=lfs diff=lfs merge=lfs -text
*.psd filter=lfs diff=lfs merge=lfs -text
*.wav filter=lfs diff=lfs merge=lfs -text
*.ogg filter=lfs diff=lfs merge=lfs -text
*.mp3 filter=lfs diff=lfs merge=lfs -text
*.glb filter=lfs diff=lfs merge=lfs -text
*.blend filter=lfs diff=lfs merge=lfs -text
*.dll filter=lfs diff=lfs merge=lfs -text
*.so filter=lfs diff=lfs merge=lfs -text
```

Pastikan `.gitignore` Godot minimal mengabaikan folder cache `.godot/`.

## Tiga Jebakan Git Khusus Godot 4

1. **Konflik `project.godot`.** File ini menyimpan Autoload, Input Map, dan Physics Layer. Umumkan di grup tim sebelum mengedit, atau serahkan merge ke satu PIC.
2. **Versi Godot 4 wajib seragam.** Seluruh empat programmer memakai versi minor/patch yang sama persis agar metadata `uid://...` di `.tscn` dan `.tres` tidak terus berubah antar komputer.
3. **Hindari scene monolitik.** Jangan menumpuk semua fitur dalam satu `main.tscn`. Pecah menjadi sub-scene mandiri di `features/` agar tim dapat bekerja paralel.

## Definition of Done

Sebuah tugas dianggap selesai jika:

- [ ] Fitur berjalan sesuai tujuan tanpa error atau warning baru di konsol Godot.
- [ ] Mengikuti [Konvensi Penamaan](/kolaborasi/konvensi-penamaan) dan [Aturan Dependensi](/arsitektur/struktur-folder#aturan-dependensi).
- [ ] Sudah lolos 1 review PR dari programmer lain.
- [ ] Tidak meninggalkan file eksperimen atau *orphan* di luar folder yang seharusnya.

# Git, Git LFS, & Definition of Done

<p class="tdd-lead">Alur branching sederhana, Git LFS untuk aset besar, dan aturan anti-konflik khusus Godot 4.</p>

## Branching Git

```text
main         # Selalu stabil & playable (rilis / demo / akhir milestone)
 └── dev     # Branch integrasi harian/sprint
      ├── feat/driving-lane
      ├── feat/phone-news-app
      ├── fix/bubble-overflow
      └── narrative/char-a-draft
```

- Tidak ada push langsung ke `main`. Semua perubahan masuk lewat Pull Request (PR) ke `dev` dengan minimal 1 review programmer lain.
- Awali pesan commit dengan: `feat:`, `fix:`, `refactor:`, `art:`, `narrative:`, atau `docs:`.

## Git LFS (Aset Biner)

File besar wajib di-track oleh Git LFS supaya repositori tetap cepat di-clone.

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

Pastikan `.gitignore` Godot minimal mengabaikan `.godot/`.

## Aturan Anti-Konflik Godot 4

1. **`project.godot`:** menyimpan Autoload, Input Map, dan Physics Layer. Kabari tim sebelum mengedit, atau serahkan merge ke satu PIC.
2. **Versi Godot 4 seragam:** keempat programmer memakai versi minor/patch yang sama agar `uid://...` di `.tscn` dan `.tres` tidak berubah antar komputer.
3. **Hindari scene monolitik:** pecah fitur menjadi sub-scene mandiri di `features/` agar pekerjaan paralel minim konflik.

## Definition of Done

- [ ] Fitur berjalan tanpa error atau warning baru di konsol Godot.
- [ ] Mengikuti [Konvensi Penamaan](/kolaborasi/konvensi-penamaan) dan [Aturan Dependensi](/arsitektur/struktur-folder#aturan-dependensi).
- [ ] Lolos 1 review PR dari programmer lain.
- [ ] Tidak meninggalkan file eksperimen di luar folder yang seharusnya.

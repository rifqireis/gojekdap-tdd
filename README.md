# Website TDD Gojekdap

Dokumentasi teknis resmi proyek **Gojekdap** (Green Pendap Studio, Godot 4) yang dibangun dengan VitePress.

- **Website live:** https://rifqireis.github.io/gojekdap-tdd/

## Perintah Lokal

```bash
npm install
npm run docs:dev      # Generate file .md di menu Downloads lalu jalankan server dev
npm run docs:build    # Generate file .md lalu build statis ke .vitepress/dist/
npm run docs:preview  # Preview hasil build produksi
```

## Unduhan Markdown

Script `scripts/generate-downloads.mjs` otomatis menghasilkan dua file di `public/downloads/` saat `docs:dev` atau `docs:build` dijalankan:
- `gojekdap-tdd-lengkap.md`
- `gojekdap-tdd-ringkas.md`

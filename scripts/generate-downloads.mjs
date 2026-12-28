import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT_DIR = path.join(ROOT, 'public', 'downloads')
const SITE_URL = 'https://rifqireis.github.io/gojekdap-tdd/'

const FULL_ORDER = [
  'index.md',
  'arsitektur/struktur-folder.md',
  'arsitektur/alur-data.md',
  'arsitektur/mekanik-kunci.md',
  'panduan/scene-dan-komponen.md',
  'panduan/animator.md',
  'panduan/dialog.md',
  'panduan/lokalisasi.md',
  'kolaborasi/konvensi-penamaan.md',
  'kolaborasi/git-dan-asset.md',
  'kolaborasi/steam-dan-performa.md',
  'kolaborasi/risiko-teknis.md',
  'adr/index.md',
  'adr/001-pemilihan-engine.md',
  'adr/002-tool-dialog.md'
]

function cleanMarkdown(raw) {
  let text = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '')
  text = text.replace(/<div class="tdd-lead">\s*/g, '')
  text = text.replace(/\s*<\/div>/g, '')
  text = text.replace(/<span class="tdd-badge-tbd">([^<]+)<\/span>/g, '[$1]')
  text = text.replace(/<details>\s*<summary>([^<]+)<\/summary>/g, '### $1\n')
  text = text.replace(/\s*<\/details>/g, '')
  // Ubah tautan internal absolut menjadi URL penuh ke website TDD
  text = text.replace(/\]\(\/(?!\/)([^)]*)\)/g, (_, p) => `](${SITE_URL}${p})`)
  return text.trim()
}

fs.mkdirSync(OUT_DIR, { recursive: true })

// 1. Versi Ringkas
const ringkasRaw = fs.readFileSync(path.join(ROOT, 'tdd-ringkas.md'), 'utf8')
const ringkasOut = [
  '> Sumber utama (selalu terbaru): ' + SITE_URL,
  '> Dokumen ini adalah versi ekspor Markdown dari website TDD Gojekdap.',
  '',
  cleanMarkdown(ringkasRaw),
  ''
].join('\n')
fs.writeFileSync(path.join(OUT_DIR, 'gojekdap-tdd-ringkas.md'), ringkasOut, 'utf8')

// 2. Versi Lengkap
const sections = [
  '# Technical Design Document: Gojekdap (Lengkap)',
  '',
  '> Sumber utama (selalu terbaru): ' + SITE_URL,
  '> Dokumen ini adalah gabungan ekspor Markdown dari website TDD Gojekdap.',
  ''
]

for (const rel of FULL_ORDER) {
  const filePath = path.join(ROOT, rel)
  const raw = fs.readFileSync(filePath, 'utf8')
  sections.push(cleanMarkdown(raw))
  sections.push('')
}

fs.writeFileSync(path.join(OUT_DIR, 'gojekdap-tdd-lengkap.md'), sections.join('\n'), 'utf8')
console.log('Generated downloads: gojekdap-tdd-ringkas.md, gojekdap-tdd-lengkap.md')

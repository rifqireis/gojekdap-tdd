import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    lang: 'id-ID',
    title: 'Gojekdap TDD',
    description: 'Technical Design Document proyek Gojekdap (Green Pendap Studio, Godot 4).',
    base: '/gojekdap-tdd/',
    cleanUrls: true,
    lastUpdated: true,
    ignoreDeadLinks: [/\/downloads\/.*\.md$/],

    head: [
      ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
      ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
      [
        'link',
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
        }
      ]
    ],

    themeConfig: {
      siteTitle: 'Gojekdap TDD',
      sidebarMenuLabel: 'Menu',
      returnToTopLabel: 'Ke atas',
      outline: {
        level: [2, 3],
        label: 'Di halaman ini'
      },
      docFooter: {
        prev: 'Sebelumnya',
        next: 'Berikutnya'
      },
      lastUpdated: {
        text: 'Diperbarui'
      },
      search: {
        provider: 'local',
        options: {
          translations: {
            button: { buttonText: 'Cari...', buttonAriaLabel: 'Cari di TDD' },
            modal: {
              noResultsText: 'Tidak ditemukan hasil untuk',
              resetButtonTitle: 'Reset pencarian',
              footer: {
                selectText: 'pilih',
                navigateText: 'navigasi',
                closeText: 'tutup'
              }
            }
          }
        }
      },

      nav: [
        {
          text: 'Downloads',
          items: [
            { text: 'Lengkap (.md)', link: '/downloads/gojekdap-tdd-lengkap.md', target: '_blank' },
            { text: 'Ringkas (.md)', link: '/downloads/gojekdap-tdd-ringkas.md', target: '_blank' }
          ]
        }
      ],

      sidebar: [
        {
          text: 'Pengantar',
          items: [
            { text: 'Ringkasan', link: '/' },
            { text: 'TDD Ringkas', link: '/tdd-ringkas' }
          ]
        },
        {
          text: 'Arsitektur',
          items: [
            { text: 'Struktur Folder', link: '/arsitektur/struktur-folder' },
            { text: 'Alur Data', link: '/arsitektur/alur-data' },
            { text: 'Mekanik Kunci & Save', link: '/arsitektur/mekanik-kunci' }
          ]
        },
        {
          text: 'Panduan',
          items: [
            { text: 'Scene & Komponen', link: '/panduan/scene-dan-komponen' },
            { text: 'Animator & State', link: '/panduan/animator' },
            { text: 'Dialog & ChatBubble', link: '/panduan/dialog' },
            { text: 'Lokalisasi (Multi-Bahasa)', link: '/panduan/lokalisasi' }
          ]
        },
        {
          text: 'Kolaborasi',
          items: [
            { text: 'Konvensi Penamaan', link: '/kolaborasi/konvensi-penamaan' },
            { text: 'Git, LFS & DoD', link: '/kolaborasi/git-dan-asset' },
            { text: 'Steam & Performa', link: '/kolaborasi/steam-dan-performa' },
            { text: 'Risiko & Ritme', link: '/kolaborasi/risiko-teknis' }
          ]
        },
        {
          text: 'Keputusan (ADR)',
          items: [
            { text: 'Indeks ADR', link: '/adr/' },
            { text: 'ADR-001: Godot 4', link: '/adr/001-pemilihan-engine' },
            { text: 'ADR-002: Dialogue Manager', link: '/adr/002-tool-dialog' }
          ]
        }
      ],

      footer: {
        message: '',
        copyright: 'Green Pendap Studio · Gojekdap TDD'
      }
    },

    mermaid: {
      theme: 'base',
      htmlLabels: false,
      flowchart: {
        htmlLabels: false,
        padding: 16,
        nodeSpacing: 36,
        rankSpacing: 44
      },
      themeVariables: {
        primaryColor: '#EFEEE4',
        primaryTextColor: '#222E24',
        primaryBorderColor: '#2A4D33',
        lineColor: '#5F8D65',
        secondaryColor: '#FBF2CC',
        tertiaryColor: '#F5F4EC',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        fontSize: '14px'
      }
    },

    vite: {
      optimizeDeps: {
        include: ['mermaid', 'fastdom']
      }
    }
  })
)

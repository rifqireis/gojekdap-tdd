import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (typeof window !== 'undefined') {
      // Ikuti tema browser client secara otomatis
      const syncSystemTheme = (isDark) => {
        try {
          window.localStorage.removeItem('vitepress-theme-appearance')
        } catch {}
        document.documentElement.classList.toggle('dark', isDark)
      }

      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      syncSystemTheme(mq.matches)
      mq.addEventListener('change', (e) => syncSystemTheme(e.matches))

      // Pastikan link menu Downloads selalu mengunduh file .md asli (tidak dipotong cleanUrls)
      document.addEventListener(
        'click',
        (event) => {
          const anchor = event.target.closest('a[href*="/downloads/gojekdap-tdd-"]')
          if (!anchor) return
          event.preventDefault()
          event.stopPropagation()
          const rawHref = anchor.getAttribute('href') || ''
          const mdHref = rawHref.endsWith('.md') ? rawHref : `${rawHref}.md`
          const filename = mdHref.split('/').pop() || 'gojekdap-tdd.md'
          const temp = document.createElement('a')
          temp.href = mdHref
          temp.setAttribute('download', filename)
          document.body.appendChild(temp)
          temp.click()
          temp.remove()
        },
        true
      )
    }
  }
}

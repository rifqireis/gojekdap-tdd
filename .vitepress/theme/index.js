import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (typeof window !== 'undefined') {
      // Buka semua blok <details> otomatis saat user mencetak / export PDF
      window.addEventListener('beforeprint', () => {
        document.querySelectorAll('details').forEach((el) => {
          el.dataset.wasOpen = el.open ? '1' : '0'
          el.open = true
        })
      })
      window.addEventListener('afterprint', () => {
        document.querySelectorAll('details').forEach((el) => {
          if (el.dataset.wasOpen === '0') {
            el.open = false
          }
        })
      })
    }
  }
}

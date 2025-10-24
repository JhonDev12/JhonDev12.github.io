// theme.js
// Manejo de modo claro/oscuro con clase 'dark' en <html>

const STORAGE_KEY = 'theme'

export function initTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    // Por defecto, iniciar en modo claro (white). Si el usuario guardó preferencia, respetarla.
    const isDark = stored ? stored === 'dark' : false
    document.documentElement.classList.toggle('dark', isDark)
  } catch {}
}

export function toggleTheme() {
  const el = document.documentElement
  const willBeDark = !el.classList.contains('dark')
  el.classList.toggle('dark', willBeDark)
  try { localStorage.setItem(STORAGE_KEY, willBeDark ? 'dark' : 'light') } catch {}
}

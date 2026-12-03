const themes = ['orange', 'dark', 'light', 'mint']
const labels = { orange: 'Oranye', dark: 'Gelap', light: 'Terang', mint: 'Mint' }

export function setupTheme(button, toast) {
  let current = 0
  try {
    const saved = localStorage.getItem('theme')
    if (themes.includes(saved)) current = themes.indexOf(saved)
  } catch {}

  const apply = () => {
    const theme = themes[current]
    document.documentElement.dataset.theme = theme
    button.setAttribute('aria-label', `Ganti tema, saat ini ${labels[theme]}`)
    try {
      localStorage.setItem('theme', theme)
    } catch {}
  }
  const change = () => {
    current = (current + 1) % themes.length
    apply()
    toast?.(`Tema: ${labels[themes[current]]}`)
  }

  apply()
  button.addEventListener('click', change)
  return () => button.removeEventListener('click', change)
}

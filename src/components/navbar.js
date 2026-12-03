import { profile } from '../data/profile.js'

export function navbar() {
  const items = [['#about', 'Tentang'], ['#skills', 'Keahlian'], ['#writing', 'Tulisan'], ['#projects', 'Proyek'], ['#experience', 'Pengalaman'], ['#contact', 'Kontak']]
  const links = items.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')
  return `<header class="site-header"><nav class="nav" aria-label="Navigasi utama"><a class="brand" href="#home">${profile.name}</a><div class="nav-links">${links}</div><div class="nav-actions"><button id="theme-toggle" class="icon-button" type="button" aria-label="Ganti tema">◐</button><button id="menu-toggle" class="icon-button menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Buka menu">☰</button></div><div id="mobile-menu" class="mobile-menu" hidden>${links}</div></nav></header>`
}

export function setupNavbar() {
  const menu = document.querySelector('#mobile-menu')
  const button = document.querySelector('#menu-toggle')
  const navLinks = document.querySelector('.nav-links')
  const links = [...navLinks.querySelectorAll('a[href^="#"]')]
  const sections = links.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean)

  const toggleMenu = () => {
    const open = menu.hidden
    menu.hidden = !open
    button.setAttribute('aria-expanded', String(open))
    button.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu')
    button.textContent = open ? '✕' : '☰'
  }
  const closeMenu = () => {
    menu.hidden = true
    button.setAttribute('aria-expanded', 'false')
    button.setAttribute('aria-label', 'Buka menu')
    button.textContent = '☰'
  }
  const activate = (section) => {
    const link = links.find((item) => item.hash === `#${section.id}`)
    if (!link) return
    links.forEach((item) => {
      const active = item === link
      item.classList.toggle('active', active)
      if (active) item.setAttribute('aria-current', 'location')
      else item.removeAttribute('aria-current')
    })
    navLinks.classList.add('has-active')
    navLinks.style.setProperty('--active-left', `${link.offsetLeft}px`)
    navLinks.style.setProperty('--active-width', `${link.offsetWidth}px`)
  }
  const syncActive = () => {
    const point = window.innerHeight * .42
    let active = null
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= point) active = section
    })
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = sections[sections.length - 1]
    if (active) {
      activate(active)
    } else {
      links.forEach((link) => {
        link.classList.remove('active')
        link.removeAttribute('aria-current')
      })
      navLinks.classList.remove('has-active')
    }
  }
  let resizeFrame = 0
  const onResize = () => {
    if (window.innerWidth > 800 && !menu.hidden) closeMenu()
    if (resizeFrame) cancelAnimationFrame(resizeFrame)
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = 0
      syncActive()
    })
  }

  button.addEventListener('click', toggleMenu)
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu))
  const observer = new IntersectionObserver(syncActive, { threshold: 0, rootMargin: '-10% 0px -65% 0px' })
  sections.forEach((section) => observer.observe(section))
  window.addEventListener('resize', onResize, { passive: true })
  syncActive()

  return () => {
    button.removeEventListener('click', toggleMenu)
    menu.querySelectorAll('a').forEach((link) => link.removeEventListener('click', closeMenu))
    observer.disconnect()
    window.removeEventListener('resize', onResize)
    if (resizeFrame) cancelAnimationFrame(resizeFrame)
  }
}

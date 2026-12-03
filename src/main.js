import { setupNavbar } from './components/navbar.js'
import { setupGallery } from './components/gallery-modal.js'
import { renderPortfolio } from './render.js'
import { setupTheme } from './utils/theme.js'
import { setupReveal } from './utils/reveal.js'
import { setupScroll, setupProjectFilters, setupWritingFilters, setupLabAccordion } from './utils/scroll.js'
import { setupTilt, setupMicroInteractions } from './utils/tilt.js'
import { setupCounters } from './utils/counter.js'
import { setupToast } from './utils/toast.js'
import { setupAboutPhotos } from './utils/about-photos.js'
import { setupVirtualCat } from './utils/virtual-cat.js'

const app = document.querySelector('#app')
app.innerHTML = renderPortfolio()

const toast = setupToast()
const cleanups = [
  setupTheme(document.querySelector('#theme-toggle'), toast),
  setupNavbar(),
  setupGallery(),
  setupReveal(),
  setupScroll(),
  setupTilt(),
  setupAboutPhotos(),
  setupVirtualCat(),
  setupMicroInteractions(),
  setupCounters(),
  setupProjectFilters(),
  setupWritingFilters(),
  setupLabAccordion(),
]

const onImageError = (event) => {
  const image = event.target
  if (!(image instanceof HTMLImageElement)) return
  if (image.matches('.hero-photo')) {
    image.closest('picture').replaceWith(Object.assign(document.createElement('div'), {
      className: 'portrait-fallback',
      textContent: 'Foto belum tersedia',
    }))
    return
  }
  if (!image.matches('.project-image img')) return
  image.replaceWith(Object.assign(document.createElement('div'), {
    className: 'placeholder',
    textContent: 'Preview belum tersedia',
  }))
}
document.addEventListener('error', onImageError, true)
cleanups.push(() => document.removeEventListener('error', onImageError, true))

const copyButton = document.querySelector('#copy-email')
const copyEmail = async () => {
  const text = copyButton.dataset.email
  let copied = false
  try {
    await navigator.clipboard.writeText(text)
    copied = true
  } catch {
    const input = document.createElement('textarea')
    input.value = text
    input.style.position = 'fixed'
    input.style.opacity = '0'
    document.body.append(input)
    input.select()
    try {
      copied = document.execCommand('copy')
    } catch {
      copied = false
    } finally {
      input.remove()
    }
  }
  toast(copied ? 'Email disalin ✓' : 'Gagal menyalin email. Silakan salin manual.')
}
copyButton.addEventListener('click', copyEmail)
cleanups.push(() => copyButton.removeEventListener('click', copyEmail))
cleanups.push(() => toast.destroy())

document.documentElement.classList.add('js')

const dispose = () => cleanups.reverse().forEach((cleanup) => cleanup())
const onPageHide = (event) => {
  if (!event.persisted) {
    dispose()
    window.removeEventListener('pagehide', onPageHide)
  }
}
window.addEventListener('pagehide', onPageHide)

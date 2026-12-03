import { projects } from '../data/projects.js'
import { designs } from '../data/design.js'
import { portfolioPhotos } from '../data/portfolio-photos.js'
import { videos } from '../data/videos.js'
import { certificates } from '../data/certificates.js'
import { placeholder } from '../utils/dom.js'

export function galleryModal() {
  return `<div id="gallery-modal" class="modal" hidden><div class="modal-backdrop" data-close></div><section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header><p id="modal-count"></p><h2 id="modal-title"></h2><button class="icon-button" type="button" data-close aria-label="Tutup galeri">✕</button></header><div class="modal-content"><div class="modal-media"><div id="modal-image" class="modal-image" role="group" aria-label="Galeri gambar"></div><button id="modal-prev" class="gallery-arrow prev" type="button" aria-label="Gambar sebelumnya">←</button><button id="modal-next" class="gallery-arrow next" type="button" aria-label="Gambar berikutnya">→</button><div id="modal-thumbs" class="thumbs"></div></div><div class="modal-info"><p id="modal-caption"></p><p id="modal-summary"></p><div id="modal-tech" class="tags"></div></div></div></section></div>`
}

export function setupGallery() {
  const modal = document.querySelector('#gallery-modal')
  const title = modal.querySelector('#modal-title')
  const count = modal.querySelector('#modal-count')
  const frame = modal.querySelector('#modal-image')
  const caption = modal.querySelector('#modal-caption')
  const summary = modal.querySelector('#modal-summary')
  const tech = modal.querySelector('#modal-tech')
  const thumbs = modal.querySelector('#modal-thumbs')
  const prev = modal.querySelector('#modal-prev')
  const next = modal.querySelector('#modal-next')
  const closeButton = modal.querySelector('button[data-close]')
  let lastFocus
  let current
  let index = 0
  let touchX = 0
  let closeAnimation
  let imageAnimations = []
  let displayedMedia
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const preloadNext = () => {
    if (!current || current.images.length < 2) return
    const item = current.images[(index + 1) % current.images.length]
    if (item.src) {
      const image = new Image()
      image.src = item.src
    }
  }
  const renderImage = (item) => {
    const previous = displayedMedia
    imageAnimations.forEach((animation) => animation.cancel())
    imageAnimations = []
    frame.querySelectorAll('img, video').forEach((media) => {
      if (media !== previous) media.remove()
    })
    frame.querySelectorAll('.placeholder').forEach((item) => item.remove())

    if (!item?.src && !item?.videoSrc) {
      frame.innerHTML = placeholder(item?.alt || 'Preview belum tersedia')
      displayedMedia = null
      return
    }

    const media = item.videoSrc ? document.createElement('video') : document.createElement('img')
    if (item.videoSrc) {
      media.src = item.videoSrc
      media.controls = true
      media.preload = 'metadata'
      if (item.poster) media.poster = item.poster
      media.setAttribute('aria-label', item.alt)
    } else {
      media.src = item.src
      media.alt = item.alt
      media.width = 1200
      media.height = 800
      media.tabIndex = 0
      media.setAttribute('aria-label', current?.isDesign ? 'Klik atau tekan Enter untuk memperbesar gambar' : item.alt)
    }
    media.addEventListener('error', () => {
      if (displayedMedia !== media) return
      frame.innerHTML = placeholder(item.alt || 'Preview belum tersedia')
      displayedMedia = null
    }, { once: true })
    frame.append(media)
    displayedMedia = media

    if (previous && !reducedMotion()) {
      const fadeOut = previous.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'cubic-bezier(.2,.7,.2,1)' })
      const fadeIn = media.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'cubic-bezier(.2,.7,.2,1)' })
      imageAnimations.push(fadeOut, fadeIn)
      fadeOut.onfinish = () => previous.remove()
    } else {
      previous?.remove()
    }
  }
  const render = () => {
    const item = current.images[index]
    title.textContent = current.title || item.alt
    count.textContent = current.isAlbum ? `${index + 1} / ${current.images.length}` : current.isDesign ? 'DESIGN' : `${index + 1} / ${current.images.length}`
    caption.textContent = item.alt
    summary.textContent = current.summary || ''
    tech.innerHTML = current.tech ? current.tech.map((name) => `<span class="tag">${name}</span>`).join('') : ''
    const multiple = current.images.length > 1
    prev.hidden = next.hidden = !multiple
    thumbs.hidden = !multiple
    frame.classList.remove('zoom')
    frame.classList.toggle('is-design', Boolean(current.isDesign))
    renderImage(item)
    thumbs.innerHTML = multiple
      ? current.images.map((picture, imageIndex) => {
        const thumbnail = picture.poster || picture.src
        return `<button type="button" class="thumb ${imageIndex === index ? 'selected' : ''}" data-index="${imageIndex}" aria-label="Tampilkan gambar ${imageIndex + 1}">${thumbnail ? `<img src="${thumbnail}" alt="">` : `<span>${imageIndex + 1}</span>`}</button>`
      }).join('')
      : ''
    preloadNext()
  }
  const open = (entry, trigger) => {
    closeAnimation?.cancel()
    closeAnimation = null
    current = entry
    index = 0
    lastFocus = trigger
    render()
    modal.hidden = false
    document.body.classList.add('modal-open')
    if (!reducedMotion()) {
      modal.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)' })
      modal.querySelector('.modal-panel').animate(
        [{ transform: 'scale(.96)' }, { transform: 'scale(1)' }],
        { duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)' },
      )
    }
    closeButton.focus()
  }
  const close = () => {
    if (modal.hidden || closeAnimation) return
    if (reducedMotion()) {
      finishClose()
      return
    }
    closeAnimation = modal.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 220, easing: 'cubic-bezier(.2,.7,.2,1)' },
    )
    modal.querySelector('.modal-panel').animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(.96)' }],
      { duration: 220, easing: 'cubic-bezier(.2,.7,.2,1)' },
    )
    closeAnimation.onfinish = finishClose
  }
  const finishClose = () => {
    closeAnimation = null
    modal.hidden = true
    document.body.classList.remove('modal-open')
    current = null
    lastFocus?.focus()
  }
  const step = (delta) => {
    index = (index + delta + current.images.length) % current.images.length
    render()
  }
  const toggleZoom = () => {
    if (current?.isDesign && !current.images[index]?.videoSrc) frame.classList.toggle('zoom')
  }
  const onClick = (event) => {
    if (event.target.closest('[data-close]')) close()
    if (event.target.closest('#modal-prev')) step(-1)
    if (event.target.closest('#modal-next')) step(1)
    if (event.target.closest('#modal-image img')) toggleZoom()
    const thumb = event.target.closest('[data-index]')
    if (thumb) {
      index = Number(thumb.dataset.index)
      render()
    }
    const projectButton = event.target.closest('[data-project]')
    if (projectButton) {
      const project = projects.find((item) => item.id === projectButton.dataset.project)
      if (project) open(project, projectButton)
    }
    const designButton = event.target.closest('[data-design]')
    if (designButton) {
      const item = designs.find((design) => design.number === designButton.dataset.design)
      if (item) open({ title: item.alt, images: [item], tech: [], isDesign: true }, designButton)
    }
    const photoButton = event.target.closest('[data-photo]')
    if (photoButton) {
      const image = photoButton.querySelector('img')
      if (image) open({ title: image.alt, images: [{ src: image.src, alt: image.alt }], tech: [], isDesign: true }, photoButton)
    }
    const certificateButton = event.target.closest('[data-certificate]')
    if (certificateButton) {
      const certificate = certificates.find((item) => item.id === certificateButton.dataset.certificate)
      if (certificate) {
        open({
          title: certificate.title,
          images: [{ src: encodeURI(certificate.src), alt: certificate.alt }],
          summary: certificate.description,
          tech: [],
          isDesign: true,
        }, certificateButton)
      }
    }
    const albumButton = event.target.closest('[data-album]')
    if (albumButton && !albumButton.disabled) {
      const album = albumButton.dataset.album
      const images = album === 'designs'
        ? designs
        : album === 'photos'
          ? portfolioPhotos.map(({ src, alt }) => ({ src: encodeURI(src), alt }))
          : videos.map(({ src, title, poster }) => ({ videoSrc: src, poster, alt: title }))
      if (images.length) {
        open({ title: albumButton.dataset.albumTitle, images, tech: [], isDesign: true, isAlbum: true }, albumButton)
      }
    }
  }
  const onKeydown = (event) => {
    if (modal.hidden) return
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (event.key === 'ArrowLeft' && current.images.length > 1) {
      event.preventDefault()
      step(-1)
    } else if (event.key === 'ArrowRight' && current.images.length > 1) {
      event.preventDefault()
      step(1)
    } else if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('#modal-image img')) {
      event.preventDefault()
      toggleZoom()
    } else if (event.key === 'Tab') {
      const items = [...modal.querySelectorAll('button:not([hidden]), [href], [tabindex]:not([tabindex="-1"])')]
        .filter((item) => !item.disabled && item.getAttribute('aria-hidden') !== 'true')
      const first = items[0]
      const last = items[items.length - 1]
      if (!modal.contains(document.activeElement)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }
  const onTouchStart = (event) => { touchX = event.changedTouches[0].clientX }
  const onTouchEnd = (event) => {
    const delta = event.changedTouches[0].clientX - touchX
    if (current?.images.length > 1 && Math.abs(delta) > 45) step(delta > 0 ? -1 : 1)
  }

  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKeydown)
  frame.addEventListener('touchstart', onTouchStart, { passive: true })
  frame.addEventListener('touchend', onTouchEnd, { passive: true })

  return () => {
    document.removeEventListener('click', onClick)
    document.removeEventListener('keydown', onKeydown)
    frame.removeEventListener('touchstart', onTouchStart)
    frame.removeEventListener('touchend', onTouchEnd)
    closeAnimation?.cancel()
    imageAnimations.forEach((animation) => animation.cancel())
  }
}

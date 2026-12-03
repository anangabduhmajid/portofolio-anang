import { aboutPhotos } from '../data/about-photos.js'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () => window.matchMedia('(pointer: fine) and (hover: hover)').matches

export function setupAboutPhotos() {
  const stage = document.querySelector('.about-photo-stage')
  const stack = document.querySelector('.about-photo-stack')
  const controls = document.querySelector('.about-photo-controls')
  const dots = document.querySelector('.about-photo-dots')
  const caption = document.querySelector('.about-photo-caption')
  const fallback = document.querySelector('.about-photo-fallback')
  const status = document.querySelector('.about-photo-status')
  if (!stage || !stack || !controls || !dots || !caption || !fallback || !status) return () => {}

  const controller = new AbortController()
  const positionClasses = ['about-photo-slide--top', 'about-photo-slide--behind-right', 'about-photo-slide--behind-left']
  let disposed = false
  let activeIndex = 0
  let frame = 0
  let pointerX = 0
  let pointerY = 0
  let slides = [...stack.querySelectorAll('.about-photo-slide')].map((element, index) => ({
    element,
    image: element.querySelector('img'),
    photo: aboutPhotos[index],
    onError: null,
  }))

  const render = () => {
    if (activeIndex >= slides.length) activeIndex = 0
    slides.forEach((slide, index) => {
      const position = (index - activeIndex + slides.length) % slides.length
      slide.element.classList.remove(...positionClasses)
      slide.element.classList.add(positionClasses[position] || positionClasses[2])
      slide.element.setAttribute('aria-hidden', String(position !== 0))
      slide.element.inert = position !== 0
    })

    controls.hidden = slides.length < 2
    fallback.hidden = slides.length !== 0
    caption.textContent = slides[activeIndex]?.photo.caption || ''
    caption.hidden = !caption.textContent
    stack.setAttribute('aria-label', `Tumpukan foto Anang Abduh Majid, foto ${slides.length ? activeIndex + 1 : 0} dari ${slides.length}`)
    dots.replaceChildren()

    slides.forEach((slide, index) => {
      const dot = document.createElement('button')
      dot.className = `about-photo-dot${index === activeIndex ? ' is-current' : ''}`
      dot.type = 'button'
      dot.dataset.photoIndex = String(index)
      dot.setAttribute('aria-label', `Tampilkan foto ${index + 1} dari ${slides.length}`)
      dot.setAttribute('aria-pressed', String(index === activeIndex))
      dots.append(dot)
    })
  }

  const removeSlide = (slide, message) => {
    if (!slides.includes(slide)) return
    const activeSlide = slides[activeIndex]
    const removedIndex = slides.indexOf(slide)
    slide.image.removeEventListener('error', slide.onError)
    slide.element.remove()
    slides = slides.filter((item) => item !== slide)
    activeIndex = activeSlide === slide
      ? (slides.length ? removedIndex % slides.length : 0)
      : Math.max(0, slides.indexOf(activeSlide))
    if (message) status.textContent = message
    render()
  }

  const watchImage = (slide) => {
    slide.onError = () => removeSlide(slide, 'Foto tidak dapat dimuat.')
    slide.image.addEventListener('error', slide.onError, { once: true })
  }

  const moveTo = (index) => {
    if (slides.length < 2) return
    activeIndex = (index + slides.length) % slides.length
    render()
  }
  const onStackClick = () => moveTo(activeIndex + 1)
  const onStackKeydown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      moveTo(activeIndex + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      moveTo(activeIndex - 1)
    }
  }
  const onControlsClick = (event) => {
    if (!(event.target instanceof Element)) return
    const button = event.target.closest('button')
    if (!button || !controls.contains(button)) return
    if (button.dataset.photoAction === 'next') moveTo(activeIndex + 1)
    else if (button.dataset.photoAction === 'previous') moveTo(activeIndex - 1)
    else if (button.dataset.photoIndex !== undefined) moveTo(Number(button.dataset.photoIndex))
  }

  slides.forEach(watchImage)
  render()
  stack.addEventListener('click', onStackClick)
  stack.addEventListener('keydown', onStackKeydown)
  controls.addEventListener('click', onControlsClick)

  const addPhoto = (photo, photoIndex) => {
    const element = document.createElement('figure')
    element.className = 'about-photo-slide about-photo-slide--polaroid'
    element.style.setProperty('--photo-rotation', ['-4deg', '3deg', '-2deg'][photoIndex] || '0deg')
    const image = document.createElement('img')
    image.alt = photo.alt
    image.width = 4
    image.height = 5
    image.loading = 'lazy'
    image.decoding = 'async'
    element.append(image)
    stack.append(element)
    const slide = { element, image, photo, onError: null }
    slides.push(slide)
    watchImage(slide)
    image.src = photo.src
    render()
  }

  const checkAdditionalPhotos = async () => {
    for (const [index, photo] of aboutPhotos.slice(1).entries()) {
      let response
      try {
        response = await fetch(photo.src, { method: 'HEAD', signal: controller.signal })
      } catch {
        if (!disposed) status.textContent = 'Foto tambahan tidak dapat diperiksa.'
        continue
      }
      if (disposed) return
      const contentType = response.headers.get('content-type') || ''
      if (response.ok && contentType.startsWith('image/')) addPhoto(photo, index + 1)
      else if (response.status !== 404 && contentType !== 'text/html') status.textContent = 'Foto tambahan tidak dapat diperiksa.'
    }
  }

  void checkAdditionalPhotos()

  const onPointerMove = (event) => {
    const rect = stage.getBoundingClientRect()
    pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - .5) * 2))
    pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - .5) * 2))
    if (frame) return
    frame = requestAnimationFrame(() => {
      frame = 0
      stage.style.setProperty('--about-tilt-x', `${pointerX * 5}deg`)
      stage.style.setProperty('--about-tilt-y', `${pointerY * -5}deg`)
    })
  }
  const onPointerLeave = () => {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    stage.style.setProperty('--about-tilt-x', '0deg')
    stage.style.setProperty('--about-tilt-y', '0deg')
  }

  if (finePointer() && !reducedMotion()) {
    stage.addEventListener('pointermove', onPointerMove, { passive: true })
    stage.addEventListener('pointerleave', onPointerLeave, { passive: true })
  }

  return () => {
    disposed = true
    controller.abort()
    stack.removeEventListener('click', onStackClick)
    stack.removeEventListener('keydown', onStackKeydown)
    controls.removeEventListener('click', onControlsClick)
    stage.removeEventListener('pointermove', onPointerMove)
    stage.removeEventListener('pointerleave', onPointerLeave)
    slides.forEach((slide) => slide.image.removeEventListener('error', slide.onError))
    if (frame) cancelAnimationFrame(frame)
  }
}

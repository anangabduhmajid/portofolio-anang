const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function setupScroll() {
  const progress = document.querySelector('.scroll-progress')
  const timelines = [...document.querySelectorAll('.timeline')]
  const marquee = document.querySelector('.marquee')
  const topologyLayers = [...document.querySelectorAll('.topology-layer')]
  let frame = 0
  let previousY = window.scrollY
  let previousTime = performance.now()

  const update = (now = performance.now()) => {
    frame = 0
    const y = window.scrollY
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, y / max)) : 0})`

    timelines.forEach((timeline) => {
      const rect = timeline.getBoundingClientRect()
      const pct = Math.max(0, Math.min(1, (window.innerHeight * .72 - rect.top) / Math.max(rect.height, 1)))
      timeline.style.setProperty('--timeline-progress', pct)
    })

    if (marquee && !reduce()) {
      const elapsed = Math.max(now - previousTime, 1)
      const velocity = Math.abs(y - previousY) / elapsed
      const duration = Math.max(16, 22 - Math.min(velocity * 4, 6))
      marquee.style.setProperty('--marquee-duration', `${duration}s`)
    }
    if (!reduce()) {
      topologyLayers.forEach((layer) => {
        layer.style.setProperty('--parallax-y', `${Math.max(-24, Math.min(24, y * -.025))}px`)
      })
    }
    previousY = y
    previousTime = now
  }
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  const onAnchorClick = (event) => {
    const link = event.currentTarget
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)))
    if (!target) return
    event.preventDefault()
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash)
    target.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' })
  }
  const anchors = [...document.querySelectorAll('a[href^="#"]')]
  anchors.forEach((link) => link.addEventListener('click', onAnchorClick))
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  update()

  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    anchors.forEach((link) => link.removeEventListener('click', onAnchorClick))
    if (frame) cancelAnimationFrame(frame)
  }
}

export function setupProjectFilters() {
  const controls = document.querySelector('.project-filters')
  const grid = document.querySelector('.projects-grid')
  const result = document.querySelector('#project-results')
  const designSection = document.querySelector('.design-section')
  const designCount = Number(document.querySelector('.portfolio-album[data-album="designs"]')?.dataset.albumCount || 0)
  if (!controls || !grid) return () => {}

  const cards = [...grid.querySelectorAll('.project-card')]
  const animations = new Set()
  const enteringCards = new Set()
  let transitionId = 0
  let transitionTimer

  const apply = (filter) => {
    transitionId += 1
    const activeId = transitionId
    animations.forEach((animation) => animation.cancel())
    animations.clear()
    enteringCards.clear()
    clearTimeout(transitionTimer)
    const before = new Map(cards.map((card) => [card, card.getBoundingClientRect()]))
    let count = 0

    cards.forEach((card) => {
      const matches = filter !== 'design' && (filter === 'all' || card.dataset.kind === filter)
      card.setAttribute('aria-hidden', String(!matches))
      card.inert = !matches
      card.style.pointerEvents = ''
      if (matches) {
        const isEntering = card.hidden
        card.hidden = false
        count += 1
        if (isEntering) enteringCards.add(card)
        if (isEntering && !reduce()) {
          const animation = card.animate(
            [{ transform: 'scale(.96)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
            { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' },
          )
          animations.add(animation)
          animation.onfinish = () => animations.delete(animation)
        }
      } else if (!card.hidden && !reduce()) {
        card.style.pointerEvents = 'none'
        const animation = card.animate(
          [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.96)', opacity: 0 }],
          { duration: 200, easing: 'cubic-bezier(.2,.7,.2,1)' },
        )
        animations.add(animation)
        animation.onfinish = () => {
          animations.delete(animation)
          if (activeId === transitionId) {
            card.hidden = true
            card.style.pointerEvents = ''
          }
        }
      } else {
        card.hidden = true
        card.style.pointerEvents = ''
      }
    })

    if (filter === 'design') count = designCount
    result.textContent = `${count} ${filter === 'design' ? 'desain' : 'proyek'}`
    controls.querySelectorAll('[data-filter]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter))
    })

    if (!reduce()) {
      transitionTimer = setTimeout(() => {
        if (activeId !== transitionId) return
        cards.filter((card) => !card.hidden && !enteringCards.has(card)).forEach((card) => {
          const from = before.get(card)
          const to = card.getBoundingClientRect()
          const dx = from.left - to.left
          const dy = from.top - to.top
          if (dx || dy) {
            const animation = card.animate(
              [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'translate(0, 0)' }],
              { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' },
            )
            animations.add(animation)
            animation.onfinish = () => animations.delete(animation)
          }
        })
        enteringCards.clear()
      }, 210)
    } else enteringCards.clear()

    if (filter === 'design') {
      designSection?.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' })
    }
  }

  const onClick = (event) => {
    const button = event.target.closest('[data-filter]')
    if (button && controls.contains(button)) apply(button.dataset.filter)
  }
  controls.addEventListener('click', onClick)
  apply('all')

  return () => {
    controls.removeEventListener('click', onClick)
    clearTimeout(transitionTimer)
    animations.forEach((animation) => animation.cancel())
  }
}

export function setupWritingFilters() {
  const controls = document.querySelector('.writing-filters')
  const grid = document.querySelector('.writing-card-grid')
  if (!controls || !grid) return () => {}

  const cards = [...grid.querySelectorAll('.writing-card')]
  const animations = new Set()
  const apply = (type) => {
    animations.forEach((animation) => animation.cancel())
    animations.clear()
    const before = new Map(cards.filter((card) => !card.hidden).map((card) => [card, card.getBoundingClientRect()]))
    cards.forEach((card) => {
      const matches = type === 'all' || card.dataset.writingType === type
      card.setAttribute('aria-hidden', String(!matches))
      card.inert = !matches
      card.hidden = !matches
    })
    cards.filter((card) => !card.hidden).forEach((card) => {
      const previous = before.get(card)
      const next = card.getBoundingClientRect()
      if (reduce()) return
      const animation = previous
        ? card.animate(
          [{ transform: `translate(${previous.left - next.left}px,${previous.top - next.top}px)` }, { transform: 'translate(0,0)' }],
          { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' },
        )
        : card.animate(
          [{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
          { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' },
        )
      animations.add(animation)
      animation.onfinish = () => animations.delete(animation)
    })
    controls.querySelectorAll('[data-writing-filter]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.writingFilter === type))
    })
  }
  const onClick = (event) => {
    const button = event.target.closest('[data-writing-filter]')
    if (button && controls.contains(button)) apply(button.dataset.writingFilter)
  }
  controls.addEventListener('click', onClick)
  apply('all')

  return () => {
    controls.removeEventListener('click', onClick)
    animations.forEach((animation) => animation.cancel())
  }
}

export function setupLabAccordion() {
  const cards = [...document.querySelectorAll('.lab-card')]
  const animations = new Map()
  const cleanups = []

  const setOpen = (card, open) => {
    cards.forEach((other) => {
      const details = other.querySelector('.lab-details')
      const button = other.querySelector('.lab-toggle')
      if (!details || !button) return
      const active = other === card && open
      button.setAttribute('aria-expanded', String(active))
      button.setAttribute('aria-label', `${active ? 'Tutup' : 'Buka'} detail ${other.querySelector('h3').textContent}`)
      details.inert = !active
      other.classList.toggle('is-open', active)
      const previous = animations.get(details)
      previous?.cancel()
      animations.delete(details)

      if (active) {
        details.hidden = false
        const height = details.scrollHeight
        if (reduce()) {
          details.style.height = ''
          return
        }
        const animation = details.animate(
          [{ height: '0px', opacity: 0 }, { height: `${height}px`, opacity: 1 }],
          { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' },
        )
        animations.set(details, animation)
        animation.onfinish = () => {
          if (animations.get(details) !== animation) return
          details.style.height = ''
          animations.delete(details)
        }
      } else if (!details.hidden) {
        if (reduce()) {
          details.hidden = true
          details.style.height = ''
          return
        }
        const height = details.getBoundingClientRect().height
        const animation = details.animate(
          [{ height: `${height}px`, opacity: 1 }, { height: '0px', opacity: 0 }],
          { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' },
        )
        animations.set(details, animation)
        animation.onfinish = () => {
          if (animations.get(details) !== animation) return
          details.hidden = true
          details.style.height = ''
          animations.delete(details)
        }
      }
    })
  }

  cards.forEach((card, index) => {
    const details = card.querySelector('.lab-details')
    const button = card.querySelector('.lab-toggle')
    if (!details || !button) return
    details.id = `lab-detail-${index}`
    details.inert = true
    button.setAttribute('aria-controls', details.id)
    const onClick = () => setOpen(card, button.getAttribute('aria-expanded') !== 'true')
    button.addEventListener('click', onClick)
    cleanups.push(() => button.removeEventListener('click', onClick))
  })

  return () => {
    cleanups.forEach((cleanup) => cleanup())
    animations.forEach((animation) => animation.cancel())
  }
}

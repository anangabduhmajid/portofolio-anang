const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function setupCounters() {
  const targets = [...document.querySelectorAll('[data-count]')]
  if (!('IntersectionObserver' in window)) {
    targets.forEach((target) => {
      target.textContent = target.dataset.count
    })
    return () => {}
  }

  const frames = new Set()
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return
      const raw = target.dataset.count
      const number = Number(raw.replace(',', '.'))
      const decimals = raw.includes(',') ? raw.split(',')[1].length : 0
      const format = (value) => decimals
        ? value.toFixed(decimals).replace('.', ',')
        : String(Math.round(value))

      if (reduced() || Number.isNaN(number)) {
        target.textContent = raw
      } else {
        const start = performance.now()
        const draw = (now) => {
          frames.delete(frame)
          const progress = Math.min((now - start) / 1200, 1)
          target.textContent = format(number * (1 - (1 - progress) ** 3))
          if (progress < 1) {
            frame = requestAnimationFrame(draw)
            frames.add(frame)
          }
        }
        let frame = requestAnimationFrame(draw)
        frames.add(frame)
      }
      observer.unobserve(target)
    })
  }, { threshold: .65 })

  targets.forEach((target) => observer.observe(target))
  return () => {
    observer.disconnect()
    frames.forEach((frame) => cancelAnimationFrame(frame))
  }
}

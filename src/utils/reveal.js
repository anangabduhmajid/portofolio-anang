export function setupReveal() {
  const items = [...document.querySelectorAll('[data-reveal], .timeline article')]
  const showAll = () => items.forEach((item) => item.classList.add('is-visible'))
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    showAll()
    return () => {}
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      const children = entry.target.matches('[data-reveal]')
        ? entry.target.querySelectorAll('.skill-card, .lab-card, .project-card, .additional-grid article, .design-card')
        : []
      entry.target.classList.add('is-visible')
      children.forEach((child, index) => child.style.setProperty('--reveal-delay', `${index * 80}ms`))
      observer.unobserve(entry.target)
    })
  }, { threshold: .12 })

  items.forEach((item) => observer.observe(item))
  return () => observer.disconnect()
}

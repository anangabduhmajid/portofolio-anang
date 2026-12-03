import { journey } from '../data/journey.js'

export function journeySection() {
  return `<section id="journey" class="section wrap" aria-labelledby="journey-title" data-reveal>
    <p class="section-number">PERJALANAN</p>
    <h2 id="journey-title">Langkah demi langkah.</h2>
    <div class="timeline journey-timeline">${journey.map((item) => `<article><p class="timeline-period">${item.period}</p><h3>${item.title}</h3><p>${item.detail}</p></article>`).join('')}</div>
  </section>`
}

import { profile } from '../data/profile.js'

export function contact() {
  const extra = [['GitHub', profile.github], ['LinkedIn', profile.linkedin]]
    .filter(([, url]) => url)
    .map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`)
    .join('')

  return `<section id="contact" class="section wrap" aria-labelledby="contact-title" data-reveal>
    <p class="section-number">KONTAK</p>
    <h2 id="contact-title">Mari bekerja bersama.</h2>
    <a class="contact-primary" href="mailto:${profile.email}">
      <span>Hubungi saya <span aria-hidden="true">↗</span></span>
    </a>
    <div class="contact-card">
      <p>Saya terbuka untuk peluang Helpdesk, IT Monitoring Support, Network Administrator, dan peran IT lainnya.</p>
      <div class="contact-links">
        <a href="mailto:${profile.email}">${profile.email} ↗</a>
        <button id="copy-email" class="copy-email" type="button" data-email="${profile.email}">Salin email</button>
        <a href="https://wa.me/${profile.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        <a href="${profile.instagram}" target="_blank" rel="noopener noreferrer">Instagram @teman_langit31 ↗</a>
        ${extra}
      </div>
      <p class="location">${profile.location}</p>
    </div>
  </section>`
}

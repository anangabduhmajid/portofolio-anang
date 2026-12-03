import { certificates } from '../data/certificates.js'

const certificateCard = (certificate) => {
  const src = encodeURI(certificate.src)
  const preview = certificate.type === 'pdf'
    ? '<span class="certificate-pdf" aria-hidden="true">PDF</span>'
    : `<img src="${src}" alt="" loading="lazy">`
  const action = certificate.type === 'pdf' ? 'Buka sertifikat PDF' : 'Klik untuk melihat'
  const card = `<span class="certificate-preview">${preview}<span class="certificate-action">${action}</span></span>
    <span class="certificate-info"><strong>${certificate.title}</strong><span>${certificate.description}</span></span>`

  if (certificate.type === 'pdf') {
    return `<a class="certificate-card" href="${src}" target="_blank" rel="noopener noreferrer" aria-label="Buka ${certificate.title} dalam tab baru">${card}</a>`
  }
  return `<button class="certificate-card" type="button" data-certificate="${certificate.id}" aria-label="Lihat sertifikat ${certificate.title}">${card}</button>`
}

export function certificatesSection() {
  return `<section id="certificates" class="section wrap certificates-section" aria-labelledby="certificates-title" data-reveal>
    <p class="section-number">SERTIFIKAT / PELATIHAN</p>
    <h2 id="certificates-title">Sertifikat dan pengembangan kompetensi.</h2>
    <p class="section-intro">Sertifikat kompetensi, pelatihan, konferensi, dan seminar yang telah diikuti.</p>
    <div class="certificate-grid">${certificates.map(certificateCard).join('')}</div>
  </section>`
}

import { aboutPhotos } from '../data/about-photos.js'
import { profile } from '../data/profile.js'
import { skillGroups } from '../data/skills.js'

const skillSources = [
  { title: 'Jaringan', tone: 'cyan', source: skillGroups[0] },
  { title: 'Web', tone: 'yellow', source: skillGroups[1] },
  { title: 'Quality', tone: 'lime', source: skillGroups[2] },
]

const skillGroupMarkup = ({ title, tone, source }) => `
  <div class="about-skill-group about-skill-group--${tone}">
    <h4>${title}</h4>
    <ul class="about-skill-pills">${source.items.map((item) => `<li>${item}</li>`).join('')}</ul>
  </div>`

export function about() {
  const photo = aboutPhotos[0]
  const education = profile.education.map((item) => `<span>${item.level} ${item.institution} (${item.period})</span>`).join('')

  return `<section id="about" class="section wrap" aria-labelledby="about-title">
    <p class="section-number">01 / TENTANG SAYA</p>
    <h2 id="about-title">Siapa saya dalam 30 detik.</h2>
    <div class="about-layout">
      <article class="about-photo-card" aria-label="Foto-foto Anang Abduh Majid" data-reveal>
        <p class="about-card-kicker">FOTO-FOTO SAYA</p>
        <div class="about-photo-stage">
          <div class="about-photo-stack" id="about-photo-stack" role="group" aria-label="Tumpukan foto Anang Abduh Majid" tabindex="0">
            <figure class="about-photo-slide about-photo-slide--top about-photo-slide--sticker">
              <img src="${photo.src}" alt="${photo.alt}" width="437" height="571" loading="lazy" decoding="async">
            </figure>
          </div>
          <p class="about-photo-fallback" hidden>Foto belum tersedia.</p>
        </div>
        <div class="about-photo-controls" role="group" aria-label="Navigasi foto" hidden>
          <button class="about-photo-arrow" type="button" data-photo-action="previous" aria-label="Foto sebelumnya" aria-controls="about-photo-stack">←</button>
          <div class="about-photo-dots" role="group" aria-label="Pilih foto"></div>
          <button class="about-photo-arrow" type="button" data-photo-action="next" aria-label="Foto berikutnya" aria-controls="about-photo-stack">→</button>
        </div>
        <div class="about-photo-caption-slot"><p class="about-photo-caption" aria-live="polite">${photo.caption}</p></div>
        <p class="about-photo-status" role="status" aria-live="polite"></p>
      </article>

      <article class="about-bio-card" aria-label="Ringkasan profil" data-reveal>
        <div class="about-bio-copy">
          <p>Saya menggabungkan pemahaman jaringan, perangkat, software, dan web untuk menjaga sistem tetap stabil dan membantu pekerjaan berjalan.</p>
          <p>${profile.status} dengan IPK ${profile.ipk}. Rincian pendidikan, sertifikasi, dan kesiapan kerja ada di bawah.</p>
        </div>
        <dl class="about-facts">
          <div><dt>DOMISILI</dt><dd>${profile.location}</dd></div>
          <div><dt>PENDIDIKAN</dt><dd>${education}</dd></div>
          <div><dt>SERTIFIKASI</dt><dd>${profile.certification} (${profile.certificationYear})</dd></div>
          <div><dt>BAHASA</dt><dd>${profile.languages.join('; ')}</dd></div>
        </dl>
        <div class="about-targets">
          <p>Yang sedang saya cari:</p>
          <ul>${profile.targetRoles.map((role) => `<li>${role}</li>`).join('')}</ul>
          <p class="about-availability">Siap onsite dan sistem shift</p>
        </div>
      </article>

      <article class="about-skills-card" aria-labelledby="about-skills-title" data-reveal>
        <h3 id="about-skills-title">Kemampuan &amp; Tools</h3>
        <div class="about-skill-groups">${skillSources.map(skillGroupMarkup).join('')}</div>
      </article>
    </div>
  </section>`
}

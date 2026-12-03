import { portfolioPhotos } from '../data/portfolio-photos.js'
import { designs } from '../data/design.js'
import { videos } from '../data/videos.js'

const albumCard = ({ id, title, count, cover, itemCount = 0, disabled = false }) => `
  <button class="portfolio-album${disabled ? ' portfolio-album--empty' : ''}" type="button" data-album="${id}" data-album-title="${title}" data-album-count="${itemCount}" aria-label="${title}, ${count}"${disabled ? ' disabled' : ''}>
    ${cover ? `<img src="${cover}" alt="" loading="lazy">` : '<span class="portfolio-album-icon" aria-hidden="true">▶</span>'}
    <span class="portfolio-album-copy"><span class="portfolio-album-count">${count}</span><strong>${title}</strong><span>${disabled ? 'Segera hadir' : 'Klik untuk melihat album'}</span></span>
  </button>`

export function design() {
  const videoAlbum = videos.length
    ? albumCard({ id: 'videos', title: 'Video', count: `${videos.length} video`, cover: videos[0].poster })
    : albumCard({ id: 'videos', title: 'Video', count: 'Belum ada video', disabled: true })
  const photoAlbum = portfolioPhotos.length
    ? albumCard({ id: 'photos', title: 'Hasil Jepretan', count: `${portfolioPhotos.length} foto`, cover: encodeURI(portfolioPhotos[0].src) })
    : albumCard({ id: 'photos', title: 'Hasil Jepretan', count: 'Belum ada foto', disabled: true })

  return `<section class="design-section" aria-labelledby="design-title">
    <div class="wrap" data-reveal>
      <p class="section-number">DESAIN / KARYA VISUAL</p>
      <h2 id="design-title">Desain, video, dan foto.</h2>
      <p class="section-intro">Pilih album untuk melihat detail karya desain, video, dan hasil jepretan.</p>

      <div class="portfolio-album-grid">
        ${albumCard({ id: 'designs', title: 'Desain Grafis', count: `${designs.length} karya`, cover: designs[0]?.src, itemCount: designs.length })}
        ${videoAlbum}
        ${photoAlbum}
      </div>
    </div>
  </section>`
}

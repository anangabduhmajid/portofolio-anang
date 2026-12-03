import { writing } from '../data/writing.js'

const sourceChip = (item) => {
  const domain = item.url ? ` · ${new URL(item.url).hostname.replace(/^www\./, '')}` : ''
  return `<span class="writing-source">${item.source}${domain}</span>`
}

const card = (item, index) => {
  const content = `${sourceChip(item)}<span class="writing-type">${item.type}</span><h3>${item.title}</h3>${item.url ? '<span class="writing-read">Baca ↗</span>' : '<span class="writing-read">Tautan belum tersedia</span>'}`
  const attributes = `class="writing-card" data-writing-type="${item.type.toLowerCase()}" data-writing-index="${index}"`
  return item.url
    ? `<a ${attributes} href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="Baca: ${item.title} — ${item.source} (membuka tab baru)">${content}</a>`
    : `<article ${attributes}>${content}</article>`
}

export function writingSection() {
  return `<section id="writing" class="section wrap" aria-labelledby="writing-title" data-reveal>
    <p class="section-number">KARYA TULIS & PUBLIKASI</p>
    <h2 id="writing-title">Artikel dan jurnal.</h2>
    <div class="writing-filters" role="group" aria-label="Filter karya tulis">
      <button type="button" data-writing-filter="all" aria-pressed="true">Semua</button>
      <button type="button" data-writing-filter="artikel" aria-pressed="false">Artikel</button>
      <button type="button" data-writing-filter="jurnal" aria-pressed="false">Jurnal</button>
    </div>
    <div class="writing-card-grid">${writing.map(card).join('')}</div>
  </section>`
}

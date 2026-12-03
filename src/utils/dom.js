export const html = (strings, ...values) => strings.reduce((out, s, i) => out + s + (values[i] ?? ''), '')
export const tagList = (items) => items.map((item) => `<span class="tag">${item}</span>`).join('')
export const placeholder = (label = 'Preview belum tersedia') => `<div class="placeholder" role="img" aria-label="${label}"><span>▧</span><small>${label}</small></div>`

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { renderPortfolio } from './src/render.js'

const staticPortfolio = {
  name: 'static-portfolio-content',
  transformIndexHtml(html) {
    return html.replace('<!--portfolio-content-->', renderPortfolio())
  },
}

export default defineConfig({ base: './', plugins: [tailwindcss(), staticPortfolio] })

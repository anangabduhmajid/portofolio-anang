import { profile } from '../data/profile.js'
import { projects } from '../data/projects.js'

export function hero() {
  return `<section id="home" class="hero wrap" aria-labelledby="hero-title">
    <svg class="topology-layer topology-hero" viewBox="0 0 1200 700" aria-hidden="true">
      <path d="M70 95 240 180 375 105 540 225 725 150 900 255 1100 130M70 95 130 315 300 380 375 105M240 180 300 380 500 450 540 225M725 150 690 365 860 440 900 255M900 255 1080 420 1100 130M130 315 80 555 290 610 500 450M500 450 690 365 760 590 1080 420" />
      <g>${[[70,95],[240,180],[375,105],[540,225],[725,150],[900,255],[1100,130],[130,315],[300,380],[500,450],[690,365],[860,440],[1080,420],[80,555],[290,610],[760,590]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="8" />`).join('')}</g>
    </svg>
    <div class="hero-copy">
      <span class="eyebrow hero-enter">AVAILABLE FOR IT OPPORTUNITIES 2026</span>
      <h1 id="hero-title" class="hero-enter">
        <span class="hero-line"><span class="hero-word">IT</span> <span class="hero-word">systems</span></span>
        <span class="hero-line"><span class="hero-word">that</span> <span class="hero-word">work.</span></span>
      </h1>
      <p class="hero-enter">Saya ${profile.name}, ${profile.status} yang fokus pada administrasi jaringan, troubleshooting, IT monitoring, dan pengembangan aplikasi web.</p>
      <p class="role-rotator hero-enter" aria-live="polite" aria-atomic="true"><span class="role-label">Fokus saya:</span><span class="role-word">IT Support</span></p>
      <div class="stats hero-stats hero-enter">
        <div><strong data-count="${profile.ipk}">${profile.ipk}</strong><span>IPK</span></div>
        <div><strong data-count="${projects.length}">${projects.length}</strong><span>Proyek</span></div>
        <div><strong data-count="${profile.certificationYear}">${profile.certificationYear}</strong><span>Sertifikasi BNSP</span></div>
      </div>
      <div class="stickers hero-enter"><span>IT SUPPORT</span><span>WEB DEVELOPER</span><span class="open"><i></i>Open to work</span></div>
    </div>
    <div class="hero-visual hero-enter" role="button" tabindex="0" aria-label="Foto Anang Abduh Majid, klik untuk mengganti warna panel" data-panel-color="yellow">
      <div class="circle hero-depth-circle"></div>
      <svg class="portrait-orbit" viewBox="0 0 360 360" aria-hidden="true">
        <defs><path id="portrait-orbit-path" d="M180 180m-148 0a148 148 0 1 1 296 0a148 148 0 1 1-296 0" /></defs>
        <text><textPath href="#portrait-orbit-path">OPEN TO WORK ✳ NETWORK MINDED ✳ WEB DEVELOPER ✳ </textPath></text>
      </svg>
      <picture class="portrait-picture">
        <img class="hero-photo" src="images/anang.png" width="550" height="683" alt="Anang Abduh Majid, foto profil setengah badan" fetchpriority="high">
      </picture>
      <span class="portrait-sticker sticker-systems">SYSTEMS<br>READY</span>
      <span class="portrait-sticker sticker-network">NETWORK<br>MINDED</span>
      <span class="portrait-sticker sticker-ipk">IPK<br>${profile.ipk}</span>
      <span class="click-hint">klik saya</span>
    </div>
  </section>`
}

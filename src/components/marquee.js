export function marquee() {
  const text = 'NETWORK ADMINISTRATION ✳ IT MONITORING ✳ WEB DEVELOPMENT ✳ '
  const loop = text.repeat(3)
  return `<div class="marquee" role="group" aria-label="Administrasi jaringan, IT Monitoring, dan Pengembangan Web">
    <div class="marquee-row" aria-hidden="true"><div class="marquee-track"><span>${loop}</span><span>${loop}</span></div></div>
  </div>`
}

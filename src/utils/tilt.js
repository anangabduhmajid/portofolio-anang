const finePointer = () => window.matchMedia('(pointer: fine) and (hover: hover)').matches
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function setupTilt() {
  const visual = document.querySelector('.hero-visual')
  if (!visual) return () => {}
  const layers = [
    [visual.querySelector('.hero-depth-circle'), .28],
    [visual.querySelector('.hero-photo'), .58],
    ...[...visual.querySelectorAll('.portrait-sticker')].map((sticker) => [sticker, 1]),
  ].filter(([layer]) => layer)
  let colorIndex = 0
  let frame = 0
  let x = 0
  let y = 0
  const apply = () => {
    frame = 0
    visual.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`
    layers.forEach(([layer, depth]) => {
      layer.style.setProperty('--depth-x', `${x * depth * 12}px`)
      layer.style.setProperty('--depth-y', `${y * depth * 12}px`)
    })
  }
  const move = (event) => {
    const rect = visual.getBoundingClientRect()
    x = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - .5) * 2))
    y = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - .5) * 2))
    if (!frame) frame = requestAnimationFrame(apply)
  }
  const leave = () => {
    if (frame) cancelAnimationFrame(frame)
    frame = 0
    visual.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'
    layers.forEach(([layer]) => {
      layer.style.setProperty('--depth-x', '0px')
      layer.style.setProperty('--depth-y', '0px')
    })
  }
  const rotatePanel = () => {
    const colors = ['yellow', 'cyan', 'pink', 'lime']
    colorIndex = (colorIndex + 1) % colors.length
    visual.dataset.panelColor = colors[colorIndex]
    visual.querySelector('.click-hint')?.remove()
  }
  const onKeydown = (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    rotatePanel()
  }
  const onClick = () => rotatePanel()

  if (finePointer() && !reducedMotion()) {
    visual.addEventListener('pointermove', move, { passive: true })
    visual.addEventListener('pointerleave', leave, { passive: true })
  }
  visual.addEventListener('click', onClick)
  visual.addEventListener('keydown', onKeydown)
  return () => {
    visual.removeEventListener('pointermove', move)
    visual.removeEventListener('pointerleave', leave)
    visual.removeEventListener('click', onClick)
    visual.removeEventListener('keydown', onKeydown)
    if (frame) cancelAnimationFrame(frame)
  }
}

export function setupMicroInteractions() {
  const words = ['IT Support', 'Network Administrator', 'IT Monitoring', 'Web Developer', 'QA Tester']
  const role = document.querySelector('.role-rotator .role-word')
  const cleanups = []
  let timer

  if (role && !reducedMotion()) {
    let index = 0
    const rotate = () => {
      index = (index + 1) % words.length
      role.animate(
        [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-8px)', opacity: 0 }],
        { duration: 200, easing: 'cubic-bezier(.2,.7,.2,1)' },
      ).onfinish = () => {
        role.textContent = words[index]
        role.animate(
          [{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
          { duration: 220, easing: 'cubic-bezier(.2,.7,.2,1)' },
        )
      }
      timer = window.setTimeout(rotate, 2500)
    }
    timer = window.setTimeout(rotate, 2500)
  }

  if (finePointer() && !reducedMotion()) {
    document.querySelectorAll('.magnetic').forEach((button) => {
      let frame = 0
      let x = 0
      let y = 0
      const apply = () => {
        frame = 0
        button.style.transform = `translate(${x}px, ${y}px)`
      }
      const move = (event) => {
        const rect = button.getBoundingClientRect()
        x = Math.max(-6, Math.min(6, (event.clientX - rect.left - rect.width / 2) * .12))
        y = Math.max(-6, Math.min(6, (event.clientY - rect.top - rect.height / 2) * .12))
        if (!frame) frame = requestAnimationFrame(apply)
      }
      const reset = () => {
        if (frame) cancelAnimationFrame(frame)
        frame = 0
        button.style.transform = ''
      }
      button.addEventListener('pointermove', move, { passive: true })
      button.addEventListener('pointerleave', reset, { passive: true })
      cleanups.push(() => {
        button.removeEventListener('pointermove', move)
        button.removeEventListener('pointerleave', reset)
        if (frame) cancelAnimationFrame(frame)
      })
    })
  }

  return () => {
    clearTimeout(timer)
    cleanups.forEach((cleanup) => cleanup())
  }
}

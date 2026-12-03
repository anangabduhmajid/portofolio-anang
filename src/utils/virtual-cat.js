const STORAGE_KEY = 'portfolio-virtual-cat-v1'

function readPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}
    const position = saved.position
    return {
      hidden: saved.hidden === true,
      muted: saved.muted !== false,
      position: position
        && Number.isFinite(position.x)
        && Number.isFinite(position.y)
        ? { x: Math.min(1, Math.max(0, position.x)), y: Math.min(1, Math.max(0, position.y)) }
        : null,
    }
  } catch {
    return {}
  }
}

export function setupVirtualCat() {
  const pet = document.querySelector('.virtual-pet')
  const cat = pet.querySelector('.virtual-pet-character')
  const menu = pet.querySelector('.virtual-pet-menu')
  const panel = pet.querySelector('.virtual-pet-panel')
  const bubble = pet.querySelector('.virtual-pet-bubble')
  const showButton = document.querySelector('.virtual-pet-show')
  const soundButton = panel.querySelector('[data-pet-action="sound"]')
  const preferences = readPreferences()
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  let muted = preferences.muted !== false
  let dragging = false
  let dragMoved = false
  let ignoreClick = false
  let storedPosition = preferences.position
  let stateTimer
  let bubbleTimer
  let walkTimer
  let audioContext
  let storageWarningShown = false

  const savePreferences = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        hidden: pet.hidden,
        muted,
        position: storedPosition,
      }))
    } catch {
      if (!storageWarningShown) {
        storageWarningShown = true
        say('Pengaturan kucing tidak dapat disimpan di browser ini.')
      }
    }
  }

  const say = (message) => {
    window.clearTimeout(bubbleTimer)
    bubble.textContent = message
    bubble.hidden = false
    bubbleTimer = window.setTimeout(() => {
      bubble.hidden = true
    }, 2800)
  }

  const setState = (state, duration) => {
    window.clearTimeout(stateTimer)
    pet.dataset.state = state
    if (duration) {
      stateTimer = window.setTimeout(() => {
        if (pet.dataset.state === state) pet.dataset.state = 'idle'
      }, duration)
    }
  }

  const setSoundControl = () => {
    soundButton.setAttribute('aria-pressed', String(!muted))
    soundButton.setAttribute('aria-label', muted ? 'Nyalakan suara kucing' : 'Matikan suara kucing')
    soundButton.querySelector('[data-pet-sound-icon]').textContent = muted ? '♪' : '♫'
    soundButton.querySelector('[data-pet-sound-label]').textContent = muted ? 'Suara mati' : 'Suara aktif'
  }

  const bounds = () => {
    const rect = pet.getBoundingClientRect()
    return {
      maxX: Math.max(0, window.innerWidth - rect.width - 8),
      maxY: Math.max(0, window.innerHeight - rect.height - 8),
    }
  }

  const placeAt = (left, top) => {
    const { maxX, maxY } = bounds()
    const x = Math.min(maxX, Math.max(8, left))
    const y = Math.min(maxY, Math.max(8, top))
    pet.style.left = `${x}px`
    pet.style.top = `${y}px`
    pet.style.right = 'auto'
    pet.style.bottom = 'auto'
  }

  const restorePosition = () => {
    if (!storedPosition || pet.hidden) return
    const { maxX, maxY } = bounds()
    placeAt(storedPosition.x * maxX, storedPosition.y * maxY)
  }

  const alignPanel = () => {
    if (panel.hidden) return
    const petRect = pet.getBoundingClientRect()
    const panelWidth = panel.getBoundingClientRect().width
    const left = Math.min(
      window.innerWidth - panelWidth - 8,
      Math.max(8, petRect.left + petRect.width - panelWidth),
    )
    panel.style.left = `${left - petRect.left}px`
    panel.style.right = 'auto'
  }

  const setControlsOpen = (open) => {
    panel.hidden = !open
    pet.dataset.controlsOpen = String(open)
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? 'Tutup kontrol kucing' : 'Buka kontrol kucing')
    if (open) alignPanel()
    else {
      panel.style.left = ''
      panel.style.right = ''
    }
  }

  const rememberPosition = () => {
    const rect = pet.getBoundingClientRect()
    const { maxX, maxY } = bounds()
    storedPosition = {
      x: maxX ? Math.min(1, Math.max(0, rect.left / maxX)) : 1,
      y: maxY ? Math.min(1, Math.max(0, rect.top / maxY)) : 1,
    }
    savePreferences()
  }

  const playMeow = () => {
    if (muted) return
    const AudioContextConstructor = window.AudioContext
    if (!AudioContextConstructor) {
      say('Suara tidak tersedia di browser ini.')
      return
    }
    try {
      audioContext ||= new AudioContextConstructor()
      if (audioContext.state === 'suspended') {
        audioContext.resume().catch(() => say('Suara tidak dapat diputar saat ini.'))
      }
      const now = audioContext.currentTime
      const oscillator = audioContext.createOscillator()
      const volume = audioContext.createGain()
      oscillator.type = 'triangle'
      oscillator.frequency.setValueAtTime(680, now)
      oscillator.frequency.exponentialRampToValueAtTime(390, now + 0.2)
      oscillator.frequency.exponentialRampToValueAtTime(560, now + 0.38)
      volume.gain.setValueAtTime(0.0001, now)
      volume.gain.exponentialRampToValueAtTime(0.055, now + 0.035)
      volume.gain.setValueAtTime(0.035, now + 0.24)
      volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.42)
      oscillator.connect(volume)
      volume.connect(audioContext.destination)
      oscillator.start(now)
      oscillator.stop(now + 0.43)
      oscillator.addEventListener('ended', () => {
        oscillator.disconnect()
        volume.disconnect()
      }, { once: true })
    } catch {
      say('Suara tidak dapat diputar saat ini.')
    }
  }

  const scheduleWalk = () => {
    window.clearTimeout(walkTimer)
    walkTimer = window.setTimeout(() => {
      if (!pet.hidden && !dragging && document.visibilityState === 'visible'
        && ['idle', 'sitting'].includes(pet.dataset.state)) {
        const state = reducedMotion.matches || Math.random() < 0.3 ? 'sitting' : 'walking'
        setState(state, 2200)
      }
      scheduleWalk()
    }, 6500 + Math.random() * 5000)
  }

  const onCatClick = () => {
    if (ignoreClick) {
      ignoreClick = false
      return
    }
    const wasSleeping = pet.dataset.state === 'sleeping'
    setState('happy', 1800)
    say(wasSleeping ? 'Meong! Aku sudah bangun.' : 'Meong! Senang kamu mampir.')
    playMeow()
  }

  const onPanelClick = (event) => {
    const button = event.target.closest('[data-pet-action]')
    if (!button) return
    const action = button.dataset.petAction
    if (action === 'feed') {
      setState('happy', 1800)
      say('Nyam, terima kasih!')
      playMeow()
    } else if (action === 'play') {
      setState(reducedMotion.matches ? 'happy' : 'walking', 2200)
      say('Yuk, main sebentar!')
      playMeow()
    } else if (action === 'sleep') {
      setState('sleeping')
      say('Zzz... bangunkan aku kalau mau bermain.')
    } else if (action === 'sound') {
      muted = !muted
      setSoundControl()
      savePreferences()
      say(muted ? 'Suara dimatikan.' : 'Suara dinyalakan.')
      if (!muted) playMeow()
    } else if (action === 'hide') {
      setControlsOpen(false)
      pet.hidden = true
      showButton.hidden = false
      savePreferences()
      showButton.focus()
    }
  }

  const onMenuClick = () => {
    setControlsOpen(panel.hidden)
  }

  let pointerStart
  const onPointerDown = (event) => {
    if (event.button !== 0) return
    ignoreClick = false
    const rect = pet.getBoundingClientRect()
    pointerStart = { x: event.clientX, y: event.clientY, left: rect.left, top: rect.top }
    dragMoved = false
    dragging = true
    cat.setPointerCapture(event.pointerId)
    cat.classList.add('is-dragging')
    if (pet.dataset.state === 'walking') setState('idle')
  }

  const onPointerMove = (event) => {
    if (!dragging || !pointerStart) return
    const deltaX = event.clientX - pointerStart.x
    const deltaY = event.clientY - pointerStart.y
    if (Math.abs(deltaX) + Math.abs(deltaY) > 5) dragMoved = true
    if (dragMoved) placeAt(pointerStart.left + deltaX, pointerStart.top + deltaY)
  }

  const endDrag = () => {
    if (!dragging) return
    dragging = false
    pointerStart = null
    cat.classList.remove('is-dragging')
    if (dragMoved) {
      ignoreClick = true
      rememberPosition()
      alignPanel()
    }
  }

  const onResize = () => {
    if (!pet.hidden && storedPosition) restorePosition()
    alignPanel()
  }

  const onMotionPreferenceChange = () => {
    if (reducedMotion.matches && pet.dataset.state === 'walking') setState('idle')
    scheduleWalk()
  }

  const onShowClick = () => {
    pet.hidden = false
    showButton.hidden = true
    restorePosition()
    savePreferences()
    menu.focus()
    say('Aku kembali!')
  }

  menu.addEventListener('click', onMenuClick)
  panel.addEventListener('click', onPanelClick)
  cat.addEventListener('click', onCatClick)
  cat.addEventListener('pointerdown', onPointerDown)
  cat.addEventListener('pointermove', onPointerMove)
  cat.addEventListener('pointerup', endDrag)
  cat.addEventListener('pointercancel', endDrag)
  showButton.addEventListener('click', onShowClick)
  window.addEventListener('resize', onResize, { passive: true })
  reducedMotion.addEventListener('change', onMotionPreferenceChange)

  setSoundControl()
  if (preferences.hidden) {
    pet.hidden = true
    showButton.hidden = false
  } else {
    restorePosition()
  }
  scheduleWalk()

  return () => {
    window.clearTimeout(stateTimer)
    window.clearTimeout(bubbleTimer)
    window.clearTimeout(walkTimer)
    menu.removeEventListener('click', onMenuClick)
    panel.removeEventListener('click', onPanelClick)
    cat.removeEventListener('click', onCatClick)
    cat.removeEventListener('pointerdown', onPointerDown)
    cat.removeEventListener('pointermove', onPointerMove)
    cat.removeEventListener('pointerup', endDrag)
    cat.removeEventListener('pointercancel', endDrag)
    showButton.removeEventListener('click', onShowClick)
    window.removeEventListener('resize', onResize)
    reducedMotion.removeEventListener('change', onMotionPreferenceChange)
    if (audioContext) audioContext.close().catch(() => {})
  }
}

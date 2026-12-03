export function setupToast() {
  const toast = document.createElement('div')
  toast.className = 'toast'
  toast.setAttribute('role', 'status')
  toast.setAttribute('aria-live', 'polite')
  document.body.append(toast)
  let timer

  const show = (message) => {
    toast.textContent = message
    toast.classList.add('is-visible')
    clearTimeout(timer)
    timer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400)
  }
  show.destroy = () => {
    clearTimeout(timer)
    toast.remove()
  }
  return show
}

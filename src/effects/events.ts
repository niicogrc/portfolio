import { prefersReducedMotion } from './motion'

const REBOOT = 'fx:reboot'

export const reboot = () => window.dispatchEvent(new Event(REBOOT))

export const onReboot = (listener: () => void) => {
  window.addEventListener(REBOOT, listener)
  return () => window.removeEventListener(REBOOT, listener)
}

/** «rm -rf /»: borra la página de abajo arriba, reinicia y lo deja todo como estaba. */
export function wipePage() {
  if (prefersReducedMotion()) return
  const parts = [...document.querySelectorAll<HTMLElement>('.main > *:not(.end-prompt), .navbar')].reverse()
  const animations = parts.map((part, i) =>
    part.animate(
      { clipPath: ['inset(0 0 0 0)', 'inset(0 0 100% 0)'] },
      { duration: 700, delay: 250 + i * 90, easing: 'steps(24)', fill: 'forwards' },
    ))
  setTimeout(reboot, 1500)
  // Vuelve detrás de la pantalla de arranque
  setTimeout(() => animations.forEach(animation => animation.cancel()), 2000)
}

/** Cambia el tema repintando la pantalla fila a fila, como un monitor viejo. */
export function repaintTheme(apply: () => void) {
  if (prefersReducedMotion() || !document.startViewTransition) return apply()
  const root = document.documentElement
  root.dataset.repaint = ''
  document.startViewTransition(apply).finished.finally(() => delete root.dataset.repaint)
}

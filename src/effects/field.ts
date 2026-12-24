/*
 * Fondo de caracteres alrededor de la ventana. Ondea con el ratón y el scroll,
 * y se duerme solo: sin actividad, en segundo plano o sin hueco a los lados no hay bucle.
 */
const GLYPHS = ['·', ':', '-', '+', '=', '*', '#']
const FRAME_MS = 1000 / 30
const AWAKE_MS = 5000
const MAX_CELLS = 6000

type Ripple = { x: number; y: number; start: number }

export function startField(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d')
  const term = document.querySelector('.term')
  if (!context || !term) return () => {}

  let width = 0
  let height = 0
  let cell = 16
  let ratio = 1
  let sprites: HTMLCanvasElement | null = null
  let frame = 0
  let last = 0
  let time = 40
  let awakeUntil = performance.now() + AWAKE_MS
  let pointer = { x: -999, y: -999 }
  let ripples: Ripple[] = []

  // Cada glifo se dibuja una vez, en gris (fila 0) y en verde (fila 1), y luego se copia
  const buildSprites = () => {
    const style = getComputedStyle(document.documentElement)
    const light = document.documentElement.dataset.theme === 'light'
    const size = Math.ceil(cell * ratio)
    sprites = document.createElement('canvas')
    sprites.width = size * GLYPHS.length
    sprites.height = size * 2
    const pen = sprites.getContext('2d')!
    pen.font = `${size * 0.8}px 'JetBrains Mono', monospace`
    pen.textAlign = 'center'
    pen.textBaseline = 'middle'
    GLYPHS.forEach((glyph, i) => {
      const strength = (i + 1) / GLYPHS.length
      pen.fillStyle = style.getPropertyValue('--muted')
      pen.globalAlpha = (light ? 0.42 : 0.3) * strength
      pen.fillText(glyph, size * (i + 0.5), size * 0.5)
      pen.fillStyle = style.getPropertyValue('--accent')
      pen.globalAlpha = 0.25 + 0.5 * strength
      pen.fillText(glyph, size * (i + 0.5), size * 1.5)
    })
  }

  const hasRoom = () => term.getBoundingClientRect().left > 24

  const draw = (now: number) => {
    context.clearRect(0, 0, canvas.width, canvas.height)
    if (!sprites || !hasRoom()) return
    const box = term.getBoundingClientRect()
    const size = sprites.height / 2
    ripples = ripples.filter(ripple => now - ripple.start < 1600)
    for (let y = 0; y < height; y += cell) {
      const behind = y > box.top && y + cell < box.bottom
      for (let x = 0; x < width; x += cell) {
        if (behind && x > box.left && x + cell < box.right) {
          x = Math.floor((box.right - cell) / cell) * cell
          continue
        }
        const wave =
          Math.sin(x * 0.011 + time * 0.5) +
          Math.sin(y * 0.014 - time * 0.4) +
          Math.sin((x + y) * 0.008 + time * 0.3)
        let level = wave / 6 + 0.32
        let heat = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 130)
        for (const ripple of ripples) {
          const age = (now - ripple.start) / 1600
          const edge = Math.abs(Math.hypot(x - ripple.x, y - ripple.y) - age * 520)
          heat = Math.max(heat, (1 - edge / 46) * (1 - age))
        }
        level += heat * 0.7
        if (level < 0.12) continue
        const glyph = Math.min(GLYPHS.length - 1, Math.floor(level * GLYPHS.length))
        context.drawImage(sprites, glyph * size, heat > 0.2 ? size : 0, size, size, x * ratio, y * ratio, size, size)
      }
    }
  }

  const loop = (now: number) => {
    frame = 0
    const energy = Math.min(1, (awakeUntil - now) / 1500)
    if (energy <= 0 && !ripples.length) return
    if (now - last >= FRAME_MS - 2) {
      time += Math.min(0.1, (now - last) / 1000) * Math.max(0, energy)
      last = now
      draw(now)
    }
    frame = requestAnimationFrame(loop)
  }
  const run = () => {
    if (!frame && !document.hidden && hasRoom()) frame = requestAnimationFrame(loop)
  }
  const wake = () => {
    awakeUntil = performance.now() + AWAKE_MS
    run()
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    frame = 0
  }

  const resize = () => {
    width = innerWidth
    height = innerHeight
    ratio = Math.min(devicePixelRatio, 2)
    cell = Math.max(16, Math.ceil(Math.sqrt((width * height) / MAX_CELLS)))
    const room = hasRoom()
    canvas.width = room ? width * ratio : 0
    canvas.height = room ? height * ratio : 0
    if (!room) return stop()
    buildSprites()
    draw(performance.now())
    wake()
  }
  const move = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return
    pointer = { x: event.clientX, y: event.clientY }
    wake()
  }
  const press = (event: PointerEvent) => {
    ripples = [...ripples.slice(-3), { x: event.clientX, y: event.clientY, start: performance.now() }]
    wake()
  }
  const visibility = () => (document.hidden ? stop() : run())
  const themes = new MutationObserver(() => {
    if (!hasRoom()) return
    buildSprites()
    draw(performance.now())
  })

  resize()
  themes.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerdown', press, { passive: true })
  window.addEventListener('scroll', wake, { passive: true })
  document.addEventListener('visibilitychange', visibility)

  return () => {
    stop()
    themes.disconnect()
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerdown', press)
    window.removeEventListener('scroll', wake)
    document.removeEventListener('visibilitychange', visibility)
  }
}

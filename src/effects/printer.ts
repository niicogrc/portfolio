/*
 * Teclea los comandos y saca su salida fila a fila al llegar a ellos.
 *
 * No toca el texto del DOM: las letras sin teclear se vuelven transparentes con
 * la CSS Custom Highlight API y la salida se recorta con clip-path. Así no hay saltos
 * de maquetación, un lector de pantalla lee el texto entero y, si algo falla, se ve todo.
 * Solo se esconde lo que está a punto de entrar en pantalla.
 */
const HIGHLIGHT = 'fx-untyped'
const KEY_MS = 48
const COMMAND_MS = 480
const PROMPT_GAP_MS = 180
const ROW_PX = 24
const HIDDEN = 'inset(-8px -8px calc(100% + 8px) -8px)'
const SHOWN = 'inset(-8px -8px -8px -8px)'
const LISTS = '.project-grid, .blog-list, .post, .prose'

type Block = {
  element: HTMLElement
  arm: () => void
  play: () => void
  finish: () => void
}

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const pieces = (element: Element): HTMLElement[] =>
  element.matches(LISTS) ? [...element.children].flatMap(pieces) : [element as HTMLElement]

function outputOf(prompt: Element) {
  const output: HTMLElement[] = []
  for (let next = prompt.nextElementSibling; next && !next.matches('.prompt'); next = next.nextElementSibling) {
    output.push(...pieces(next))
  }
  const avatar = prompt.closest('.hero-content')?.nextElementSibling
  if (avatar && prompt === prompt.parentElement?.firstElementChild) output.push(avatar as HTMLElement)
  return output
}

/** Un rango por letra, desde esa letra hasta el final del comando. */
function rangesFrom(command: Element) {
  const walker = document.createTreeWalker(command, NodeFilter.SHOW_TEXT)
  const ranges: Range[] = []
  while (walker.nextNode()) {
    const text = walker.currentNode as Text
    for (let i = 0; i < text.length; i++) {
      const range = new Range()
      range.setStart(text, i)
      range.setEndAfter(command.lastChild!)
      ranges.push(range)
    }
  }
  return ranges
}

export function startPrinter(root: HTMLElement, ready: Promise<void>) {
  const page = root.closest<HTMLElement>('.term') ?? root
  const highlight = 'highlights' in CSS ? new Highlight() : null
  if (highlight) CSS.highlights.set(HIGHLIGHT, highlight)

  let stopped = false
  let nextSlot = 0
  let nextPrompt = 0
  const blocks = new Map<Element, Block>()

  const addCommand = (prompt: HTMLElement) => {
    const command = prompt.querySelector('.prompt-cmd')
    const ranges = highlight && command ? rangesFrom(command) : []
    let resolve = () => {}
    const typed = new Promise<void>(done => { resolve = done })
    let state: 'idle' | 'armed' | 'typing' | 'done' = 'idle'
    let cursor: HTMLElement | null = null
    const over = () => stopped || state === 'done'

    const finish = () => {
      state = 'done'
      ranges.forEach(range => highlight?.delete(range))
      cursor?.remove()
      resolve()
    }
    const type = async () => {
      await ready
      // Si hay varios comandos a la vista, arrancan en cascada
      const now = performance.now()
      const slot = Math.max(now, nextPrompt)
      nextPrompt = slot + PROMPT_GAP_MS
      if (slot > now) await wait(slot - now)
      if (over()) return
      cursor = document.createElement('span')
      cursor.className = 'fx-cursor'
      cursor.setAttribute('aria-hidden', 'true')
      page.append(cursor)
      for (let i = 0; i < ranges.length; i++) {
        if (over()) return
        // Posición relativa a la ventana: aguanta el scroll y los comandos que parten línea
        const letter = ranges[i].getClientRects()[0]
        const origin = page.getBoundingClientRect()
        if (letter) cursor.style.transform = `translate(${letter.left - origin.left - page.clientLeft}px, ${letter.top - origin.top - page.clientTop}px)`
        await wait(Math.min(KEY_MS, COMMAND_MS / ranges.length) * (0.7 + (i % 3) * 0.3))
        if (over()) return
        highlight?.delete(ranges[i])
        if (ranges[i + 1]) highlight?.add(ranges[i + 1])
      }
      await wait(90)
      finish()
    }
    blocks.set(prompt, {
      element: prompt,
      finish,
      arm: () => {
        if (state !== 'idle') return
        state = 'armed'
        if (ranges[0]) highlight?.add(ranges[0])
      },
      play: () => {
        if (state !== 'armed') return
        state = 'typing'
        type().catch(finish)
      },
    })
    return typed
  }

  const addOutput = (element: HTMLElement, prompt: HTMLElement, typed: Promise<void>) => {
    let state: 'idle' | 'armed' | 'playing' | 'done' = 'idle'
    let animation: Animation | null = null
    const finish = () => {
      state = 'done'
      animation?.cancel()
    }
    const print = async () => {
      await typed
      if (stopped || state === 'done') return
      const now = performance.now()
      const slot = Math.max(now, nextSlot)
      const rows = Math.max(2, Math.ceil(element.offsetHeight / ROW_PX))
      const duration = Math.min(620, Math.max(140, rows * 26))
      nextSlot = slot + Math.min(duration, 110)
      animation?.cancel()
      animation = element.animate(
        { clipPath: [HIDDEN, SHOWN] },
        { duration, delay: slot - now, easing: `steps(${rows})`, fill: 'backwards' },
      )
      animation.onfinish = finish
    }
    blocks.set(element, {
      element,
      finish,
      arm: () => {
        if (state !== 'idle') return
        state = 'armed'
        animation = element.animate({ clipPath: [HIDDEN, HIDDEN] }, { duration: 1, fill: 'both' })
      },
      play: () => {
        if (state !== 'armed') return
        state = 'playing'
        // Al saltar más abajo del comando, este no llega a teclearse: no hay que esperarlo
        if (prompt.getBoundingClientRect().bottom <= 0) blocks.get(prompt)?.finish()
        print().catch(finish)
      },
    })
  }

  for (const prompt of root.querySelectorAll<HTMLElement>('.prompt')) {
    if (prompt.querySelector('input')) continue
    const typed = addCommand(prompt)
    outputOf(prompt).forEach(element => addOutput(element, prompt, typed))
  }

  const settle = (block: Block) => {
    block.finish()
    near.unobserve(block.element)
    visible.unobserve(block.element)
  }
  const near = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      const block = blocks.get(target)!
      // Lo que asoma por arriba (se ha llegado saltando) no se anima
      if (boundingClientRect.top < 0) settle(block)
      else if (isIntersecting) block.arm()
    }
  }, { rootMargin: '0px 0px 300px 0px' })
  const visible = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) continue
      const block = blocks.get(target)!
      if (boundingClientRect.top < 0) {
        settle(block)
        continue
      }
      block.arm()
      block.play()
      visible.unobserve(target)
      near.unobserve(target)
    }
  }, { rootMargin: '0px 0px -24px 0px' })

  for (const block of blocks.values()) {
    const { top } = block.element.getBoundingClientRect()
    const onScreen = top >= 0 && top < innerHeight
    // Lo que ya se ve al cargar se esconde antes del primer pintado, para que no parpadee
    if (onScreen) block.arm()
    // En un post solo se anima la primera pantalla: leer sin que el texto aparezca a trozos
    if (!onScreen && block.element.closest('.post')) continue
    near.observe(block.element)
    visible.observe(block.element)
  }

  const finishAll = () => blocks.forEach(block => block.finish())
  window.addEventListener('beforeprint', finishAll)
  document.documentElement.dataset.fx = ''

  return () => {
    stopped = true
    near.disconnect()
    visible.disconnect()
    window.removeEventListener('beforeprint', finishAll)
    finishAll()
    CSS.highlights?.delete(HIGHLIGHT)
    delete document.documentElement.dataset.fx
  }
}

import { useEffect, useState } from 'react'
import { projects } from '../projects'

const LINES = [
  ['nico-bios', 'valencia, es'],
  ['[ ok ]', 'memoria: 640k, de sobra'],
  ['[ ok ]', 'montando experience/'],
  ['[ ok ]', `montando projects/ (${projects.length + 1} proyectos)`],
  ['[ ok ]', 'levantando zsh'],
]
const LOAD_MS = 1150
const OPEN_MS = 560
const SKIP_EVENTS = ['keydown', 'pointerdown', 'wheel', 'touchmove'] as const

/** Decorativa: la página ya está debajo, entera y accesible. Cualquier gesto la salta. */
export function Boot({ onOpen, onEnd }: { onOpen: () => void; onEnd: () => void }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const skip = (event?: Event) => {
      if (event instanceof KeyboardEvent && event.repeat) return
      setOpen(true)
    }
    const id = setTimeout(skip, LOAD_MS)
    SKIP_EVENTS.forEach(name => window.addEventListener(name, skip, { passive: true }))
    return () => {
      clearTimeout(id)
      SKIP_EVENTS.forEach(name => window.removeEventListener(name, skip))
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const opened = setTimeout(onOpen, OPEN_MS * 0.6)
    const ended = setTimeout(onEnd, OPEN_MS)
    return () => {
      clearTimeout(opened)
      clearTimeout(ended)
    }
  }, [open, onOpen, onEnd])

  return (
    <div className={open ? 'boot boot-open' : 'boot'} aria-hidden="true">
      <div className="boot-log">
        {LINES.map(([status, text], i) => (
          <p key={text} style={{ animationDelay: `${i * 130}ms` }}><b>{status}</b> {text}</p>
        ))}
        <p className="boot-bar" />
        <p className="boot-skip">toca o pulsa una tecla para saltar</p>
      </div>
    </div>
  )
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Boot } from './Boot'
import { onReboot } from './events'
import { startField } from './field'
import { useReducedMotion } from './motion'
import { startPrinter } from './printer'
import './effects.css'

const BOOTED = 'booted'

function isFirstVisit() {
  try {
    // Con un enlace directo a una sección o a un post, se va al grano
    return location.pathname === '/' && !location.hash && !localStorage.getItem(BOOTED)
  } catch {
    return false
  }
}

export function Effects() {
  const reduced = useReducedMotion()
  const [booting, setBooting] = useState(isFirstVisit)
  const field = useRef<HTMLCanvasElement>(null)
  const [ready] = useState(() => {
    let open = () => {}
    const promise = new Promise<void>(resolve => { open = resolve })
    return { promise, open }
  })
  const showBoot = booting && !reduced

  const endBoot = useCallback(() => {
    setBooting(false)
    try {
      localStorage.setItem(BOOTED, '1')
    } catch {
      // Sin almacenamiento, el arranque saldrá otra vez
    }
  }, [])

  useEffect(() => {
    if (!showBoot) ready.open()
  }, [showBoot, ready])

  useEffect(() => onReboot(() => setBooting(true)), [])

  useLayoutEffect(() => {
    const main = document.querySelector<HTMLElement>('.main')
    if (reduced || !main) return
    return startPrinter(main, ready.promise)
  }, [reduced, ready])

  useEffect(() => {
    if (reduced || !field.current) return
    return startField(field.current)
  }, [reduced])

  return (
    <>
      {!reduced && <canvas ref={field} className="fx-field" aria-hidden="true" />}
      {showBoot && <Boot onOpen={ready.open} onEnd={endBoot} />}
    </>
  )
}

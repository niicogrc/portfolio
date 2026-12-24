import { useRef } from 'react'
import { useOnceVisible } from './motion'

const NUMBER = /\d+(?:,(\d+))?/
const DURATION = 1300

const parse = (text: string) => Number(text.match(NUMBER)?.[0].replace(',', '.'))

/** Cuenta de `from` a `to`. El valor final siempre está en el DOM; el contador va encima. */
export function CountUp({ from, to }: { from: string; to: string }) {
  const root = useRef<HTMLSpanElement>(null)
  const live = useRef<HTMLSpanElement>(null)

  useOnceVisible(root, 1, element => {
    const start = parse(from)
    const end = parse(to)
    if (Number.isNaN(start) || Number.isNaN(end)) return
    const decimals = to.match(NUMBER)?.[1]?.length ?? 0
    const began = performance.now()
    let frame = 0
    const stop = () => {
      cancelAnimationFrame(frame)
      delete element.dataset.counting
      if (live.current) live.current.textContent = ''
    }
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - began) / DURATION))
      if (progress === 1) {
        stop()
        element.dataset.counted = ''
        return
      }
      const value = start + (end - start) * (1 - (1 - progress) ** 3)
      live.current!.textContent = to.replace(NUMBER, value.toFixed(decimals).replace('.', ','))
      element.dataset.counting = ''
      frame = requestAnimationFrame(tick)
    }
    tick(began)
    return stop
  })

  return (
    <span ref={root} className="count">
      <span className="count-final">{to}</span>
      <span ref={live} className="count-live" aria-hidden="true" />
    </span>
  )
}

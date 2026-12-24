import { useEffect, useSyncExternalStore, type RefObject } from 'react'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')

const subscribe = (onChange: () => void) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export const prefersReducedMotion = () => query.matches

export const useReducedMotion = () => useSyncExternalStore(subscribe, prefersReducedMotion)

/** Llama a `start` una sola vez, cuando el elemento se ve. `start` puede devolver su limpieza. */
export function useOnceVisible(
  ref: RefObject<HTMLElement | null>,
  threshold: number,
  start: (element: HTMLElement) => (() => void) | void,
) {
  const reduced = useReducedMotion()
  useEffect(() => {
    const element = ref.current
    if (reduced || !element) return
    let cleanup: (() => void) | void
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      cleanup = start(element)
    }, { threshold })
    observer.observe(element)
    return () => {
      observer.disconnect()
      cleanup?.()
    }
    // `start` solo se usa la primera vez que se ve el elemento
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])
}

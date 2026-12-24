/** Mueve el comparador a un lado y a otro para que se note que se arrastra. Se corta al tocarlo. */
export function hintCompare(element: HTMLElement) {
  let animation: Animation | undefined
  let stopped = false
  const stop = () => {
    stopped = true
    animation?.cancel()
  }
  const images = [...element.querySelectorAll('img')]
  Promise.all(images.map(image => image.decode())).then(() => {
    if (stopped) return
    animation = element.animate(
      ['50%', '86%', '14%', '50%'].map((split, i) => (
        { '--split': split, offset: [0, 0.3, 0.72, 1][i], easing: 'ease-in-out' }
      )),
      { duration: 2400, delay: 350 },
    )
  }).catch(() => {})
  element.addEventListener('pointerdown', stop, { once: true })
  element.addEventListener('keydown', stop, { once: true })
  return () => {
    stop()
    element.removeEventListener('pointerdown', stop)
    element.removeEventListener('keydown', stop)
  }
}

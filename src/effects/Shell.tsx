import { useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { reboot, wipePage } from './events'
import { prefersReducedMotion } from './motion'

type Entry = { id: number; command: string; output: ReactNode }

const HELP = [
  ['ls', 'qué hay por aquí'],
  ['cd <sección>', 'ir a una sección'],
  ['cat about.md', 'sobre mí'],
  ['open <enlace>', 'mail, linkedin o github'],
  ['theme', 'cambiar claro / oscuro'],
  ['reboot', 'ver el arranque otra vez'],
  ['clear', 'limpiar'],
]
const WORDS = ['help', 'ls', 'cat about.md', 'whoami', 'open mail', 'open linkedin', 'open github', 'theme', 'reboot', 'clear']

const sections = () =>
  [...document.querySelectorAll<HTMLAnchorElement>('.navbar a')].map(link => ({
    id: link.hash.slice(1),
    file: link.textContent ?? '',
  })).filter(({ id }) => id)

const textOf = (selector: string) => document.querySelector(selector)?.textContent?.trim()

export function Shell({ onTheme }: { onTheme: () => void }) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [value, setValue] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const history = useRef<string[]>([])
  const position = useRef(0)
  const nextId = useRef(0)

  const run = (command: string): ReactNode => {
    const [name, ...args] = command.toLowerCase().split(/\s+/)
    const target = args.join(' ')
    switch (name) {
      case 'help':
        return (
          <dl className="shell-help">
            {HELP.map(([usage, text]) => <div key={usage}><dt>{usage}</dt><dd>{text}</dd></div>)}
            <div><dt>…</dt><dd>y alguno que no sale aquí</dd></div>
          </dl>
        )
      case 'ls':
        return sections().map(({ file }) => file).join('  ')
      case 'cd': {
        if (!target || target === '~' || target === '..' || target === '/') {
          scrollTo({ top: 0 })
          return '~'
        }
        const wanted = target.replace(/^\.\//, '').replace(/(\/|\.md|\.sh)$/, '')
        const section = sections().find(({ id, file }) => id === wanted || file.startsWith(wanted))
        if (!section) return `cd: no existe: ${target}`
        document.getElementById(section.id)?.scrollIntoView()
        return section.file
      }
      case 'cat':
        if (target === 'about.md') return textOf('#about .about-text') ?? 'cat: about.md: no está en esta página'
        return target ? `cat: ${target}: prueba con about.md` : 'miau'
      case 'whoami':
        return textOf('.hero-title') ?? 'nico garcía'
      case 'open': {
        const link = [...document.querySelectorAll<HTMLAnchorElement>('.hero-buttons a')]
          .find(({ href }) => target && href.includes(target))
        if (!link) return 'open: mail, linkedin o github'
        link.click()
        return `abriendo ${target}…`
      }
      case 'theme':
        onTheme()
        return 'tema cambiado'
      case 'reboot':
        if (prefersReducedMotion()) return 'reiniciado, sin animaciones'
        reboot()
        return 'reiniciado'
      case 'rm':
        if (!/^-(rf|fr)\s+(\/|~|\*)/.test(target)) return 'rm: solo sé hacerlo a lo grande: rm -rf /'
        wipePage()
        return <>borrando todo… <span className="shell-punchline">era broma, sigue todo en su sitio</span></>
      case 'sudo':
        return 'este usuario no está en sudoers. se avisará a nico.'
      case 'vim':
      case 'vi':
      case 'nano':
        return `${name}: mejor no, que luego no sabes salir`
      case 'exit':
        return 'de aquí no se sale. bueno, sí: cerrando la pestaña'
      default:
        return `zsh: command not found: ${name}. prueba con help`
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const command = value.trim()
    setValue('')
    if (!command) return
    history.current.push(command)
    position.current = history.current.length
    if (command.toLowerCase() === 'clear') return setEntries([])
    const entry = { id: nextId.current++, command, output: run(command) }
    setEntries(previous => [...previous.slice(-19), entry])
    if (!/^cd\b/i.test(command)) {
      requestAnimationFrame(() => input.current?.scrollIntoView({ block: 'nearest' }))
    }
  }

  const keyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      const step = event.key === 'ArrowUp' ? -1 : 1
      position.current = Math.min(history.current.length, Math.max(0, position.current + step))
      setValue(history.current[position.current] ?? '')
    } else if (event.key === 'Tab' && !event.shiftKey && value) {
      // Solo retiene el foco si hay algo que completar
      const typed = value.toLowerCase()
      const match = [...WORDS, ...sections().map(({ id }) => `cd ${id}`)]
        .find(word => word.startsWith(typed) && word !== typed)
      if (match) {
        event.preventDefault()
        setValue(match)
      }
    }
  }

  return (
    <div className="shell">
      <div role="log" aria-label="Salida de la terminal">
        {entries.map(({ id, command, output }) => (
          <div key={id} className="shell-entry">
            <p><span className="prompt-user">$</span> {command}</p>
            <div className="shell-output">{output}</div>
          </div>
        ))}
      </div>
      <form className="prompt shell-line" onSubmit={submit}>
        <label htmlFor="shell-input">
          <span className="prompt-user">nico@valencia</span>
          <span className="prompt-sep">:</span>
          <span className="prompt-path">~</span>
          <span className="prompt-dollar">$</span>
        </label>
        <input
          ref={input} id="shell-input" className="shell-input" value={value}
          onChange={event => setValue(event.target.value)} onKeyDown={keyDown}
          aria-label="Escribe un comando; help los enseña" placeholder="escribe help"
          autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go"
        />
        <span className="cursor" aria-hidden="true" />
      </form>
    </div>
  )
}

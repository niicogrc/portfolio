import type { ReactNode } from 'react'

/** Lo justo de Markdown para el blog: párrafos, ##, listas, citas, negrita, cursiva, código y enlaces. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) return <a key={i} className="text-link" href={link[2]} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (/^\*.+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>
    if (/^`.+`$/.test(part)) return <code key={i}>{part.slice(1, -1)}</code>
    return part
  })
}

function block(text: string, key: number) {
  const lines = text.split('\n')
  if (text.startsWith('## ')) return <h2 key={key} className="section-title">## {inline(text.slice(3))}</h2>
  if (text.startsWith('> ')) return <blockquote key={key}>{inline(text.replace(/^> /gm, ''))}</blockquote>
  if (text.startsWith('- ')) return <ul key={key}>{lines.map((line, i) => <li key={i}>{inline(line.slice(2))}</li>)}</ul>
  if (/^\d+\. /.test(text)) return <ol key={key}>{lines.map((line, i) => <li key={i}>{inline(line.replace(/^\d+\. /, ''))}</li>)}</ol>
  return <p key={key}>{inline(text)}</p>
}

export function Markdown({ source }: { source: string }) {
  return <div className="prose">{source.split(/\n{2,}/).map(block)}</div>
}

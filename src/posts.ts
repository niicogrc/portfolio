export type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  image?: string
  alt?: string
  body: string
}

/** Lee un post en Markdown con cabecera `clave: valor`. También lo usa vite.config.ts. */
export function parsePost(path: string, source: string): Post {
  const [, head, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? []
  if (!head) throw new Error(`Falta la cabecera en ${path}`)
  const meta = Object.fromEntries(head.split('\n').map(line => {
    const at = line.indexOf(': ')
    return [line.slice(0, at), line.slice(at + 2)]
  }))
  for (const key of ['title', 'date', 'excerpt', 'tags']) {
    if (!meta[key]) throw new Error(`Falta «${key}» en ${path}`)
  }
  return {
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    title: meta.title,
    date: meta.date,
    excerpt: meta.excerpt,
    tags: meta.tags.split(', '),
    image: meta.image,
    alt: meta.alt,
    body: body.trim(),
  }
}

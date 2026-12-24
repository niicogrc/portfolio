import { useEffect } from 'react'
import { Markdown } from './Markdown'
import { parsePost, type Post } from './posts'

const files = import.meta.glob<string>('./posts/*.md', { query: '?raw', import: 'default', eager: true })
// Dentro del mismo mes, el orden lo decide esta lista; el resto va por fecha.
const LATEST = ['repetir-el-tfg', 'reloj-del-abuelo', 'ak820-studio']
const rank = (post: Post) => (LATEST.includes(post.slug) ? LATEST.indexOf(post.slug) : LATEST.length)
const posts = Object.entries(files)
  .map(([path, source]) => parsePost(path, source))
  .sort((a, b) => b.date.localeCompare(a.date) || rank(a) - rank(b))

const formatDate = (date: string) =>
  new Date(`${date}-15`).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })

const readingTime = (post: Post) => `${Math.max(1, Math.round(post.body.split(/\s+/).length / 200))} min`

export function BlogList() {
  return (
    <div className="blog-list">
      {posts.map(post => (
        <article key={post.slug} className="blog-post">
          <div className="blog-header">
            <h3 className="blog-title"><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
            <span className="blog-date"><time dateTime={post.date}>{formatDate(post.date)}</time> · {readingTime(post)}</span>
          </div>
          <p className="blog-excerpt">{post.excerpt}</p>
        </article>
      ))}
    </div>
  )
}

export function BlogPost({ slug }: { slug: string }) {
  const index = posts.findIndex(post => post.slug === slug)
  const post = posts[index]

  useEffect(() => {
    if (post) document.title = `${post.title} · Nico García`
  }, [post])

  if (!post) {
    return (
      <section className="post">
        <h1 className="post-title">No encuentro ese post</h1>
        <p><a className="text-link" href="/#blog">← volver al blog</a></p>
      </section>
    )
  }

  const newer = posts[index - 1]
  const older = posts[index + 1]
  return (
    <article className="post fade-in">
      <h1 className="post-title">{post.title}</h1>
      <p className="blog-date"><time dateTime={post.date}>{formatDate(post.date)}</time> · {readingTime(post)} de lectura</p>
      <div className="work-skills">
        {post.tags.map(tag => <span key={tag} className="skill-tag">{tag}</span>)}
      </div>
      {post.image && <img className="post-image" src={post.image} alt={post.alt ?? ''} />}
      <Markdown source={post.body} />
      <nav className="post-nav" aria-label="Más posts">
        {newer && <a href={`/blog/${newer.slug}`}><span>← más nuevo</span>{newer.title}</a>}
        {older && <a href={`/blog/${older.slug}`} className="post-nav-older"><span>más antiguo →</span>{older.title}</a>}
      </nav>
      <p><a className="text-link" href="/#blog">cd ../blog</a></p>
    </article>
  )
}

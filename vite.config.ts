import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { parsePost } from './src/posts.ts'

const SITE = 'https://nicogarcia.dev'
const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Crea dist/blog/<slug>/index.html para que cada post tenga su dirección y su título al compartirlo. */
function blogPages(): Plugin {
  return {
    name: 'blog-pages',
    apply: 'build',
    closeBundle() {
      const template = readFileSync('dist/index.html', 'utf8')
      for (const file of readdirSync('src/posts')) {
        const post = parsePost(file, readFileSync(`src/posts/${file}`, 'utf8'))
        const title = escape(post.title)
        const excerpt = escape(post.excerpt)
        const html = template
          .replace(/<title>.*<\/title>/, () => `<title>${title} · Nico García</title>`)
          .replace(/(name="description"\s+content=")[^"]*/, (_, start) => start + excerpt)
          .replace(/(property="og:title"\s+content=")[^"]*/, (_, start) => start + title)
          .replace(/(property="og:description"\s+content=")[^"]*/, (_, start) => start + excerpt)
          .replace(/(property="og:type"\s+content=")[^"]*/, (_, start) => `${start}article`)
          .replace(/(property="og:url"\s+content=")[^"]*/, (_, start) => `${start}${SITE}/blog/${post.slug}`)
        mkdirSync(`dist/blog/${post.slug}`, { recursive: true })
        writeFileSync(`dist/blog/${post.slug}/index.html`, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blogPages()],
})

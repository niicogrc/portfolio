import { useRef, useState } from 'react'
import { hintCompare } from './effects/compareHint'
import { CountUp } from './effects/CountUp'
import { useOnceVisible } from './effects/motion'
import { projects, taller, type Project } from './projects'

function Tags({ items }: { items: string[] }) {
  return (
    <div className="work-skills">
      {items.map(item => <span key={item} className="skill-tag">{item}</span>)}
    </div>
  )
}

function Links({ name, items }: { name: string; items: Project['links'] }) {
  return (
    <div className="project-links">
      {items.map(({ label, url }) => (
        <a key={url} href={url} {...(url.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} aria-label={`${name}: ${label}`}>[{label}]</a>
      ))}
    </div>
  )
}

function BeforeAfter() {
  const [split, setSplit] = useState(50)
  const compare = useRef<HTMLDivElement>(null)
  useOnceVisible(compare, 0.6, hintCompare)
  return (
    <div ref={compare} className="compare" style={{ '--split': `${split}%` } as React.CSSProperties}>
      <img src={taller.after} width="1600" height="1000" loading="lazy" alt="Portada de la 2.0: una talla en primer plano y el titular «Imágenes que hablan con el alma»" />
      <img src={taller.before} width="1600" height="1000" loading="lazy" className="compare-before" alt="Portada de la 1.0: «Bienvenido a la nueva era del arte religioso» sobre cuatro fotos" />
      <span className="compare-tag compare-tag-before" aria-hidden="true">1.0 · 2025</span>
      <span className="compare-tag compare-tag-after" aria-hidden="true">2.0 · 2026</span>
      <span className="compare-handle" aria-hidden="true">⇆</span>
      <input
        type="range" min="0" max="100" value={split}
        onChange={event => setSplit(Number(event.target.value))}
        aria-label="Comparar la 1.0 con la 2.0"
        aria-valuetext={`${split} % de la 1.0 a la vista`}
      />
    </div>
  )
}

export function FeaturedProject() {
  return (
    <article className="featured">
      <BeforeAfter />
      <div className="featured-body">
        <h3 className="project-name">mi TFG, año y medio después</h3>
        <p className="featured-text">
          La web de un taller de imaginería religiosa fue mi primer proyecto, con todos los fallos
          de un primer proyecto. Estas navidades la he rehecho desde cero, con Claude:
          ahora se encarga una talla sin crear cuenta y se sigue desde un enlace privado, con fotos
          y chat en directo con el taller.
        </p>
        <dl className="metrics">
          {taller.metrics.map(metric => (
            <div key={metric.label} className="metric">
              <dt>{metric.label}</dt>
              <dd><del>{metric.before}</del> <span aria-hidden="true">→</span> <ins><CountUp from={metric.before} to={metric.after} /></ins></dd>
            </div>
          ))}
        </dl>
        <p className="metrics-note">Portada en móvil, medida con Lighthouse.</p>
        <Tags items={taller.stack} />
        <Links name="Taller" items={taller.links} />
      </div>
    </article>
  )
}

export function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map(project => (
        <article key={project.name} className={project.wide ? 'project-card wide' : 'project-card'}>
          {project.image && (
            <img className="project-shot" src={project.image.src} alt={project.image.alt} width="900" height="562" loading="lazy" />
          )}
          <h3 className="project-name">{project.name}</h3>
          {project.badge && <p className="project-badge">{project.badge}</p>}
          <p className="project-desc">{project.description}</p>
          <Tags items={project.stack} />
          <Links name={project.name} items={project.links} />
        </article>
      ))}
    </div>
  )
}

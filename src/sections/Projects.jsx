import Section, { EntryHeader, Highlights } from "../components/Section"
import { projects } from "../data/projects"

const linkClass =
  "font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="divide-y divide-line">
        {projects.map((p) => (
          <article key={p.title} className="py-10 first:pt-0 last:pb-0">
            <EntryHeader title={p.title} date={p.date} />
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
              {p.tech.map((t) => (
                <li key={t} className="rounded bg-panel px-2 py-0.5 text-[0.8125rem] text-muted">
                  {t}
                </li>
              ))}
            </ul>
            <Highlights items={p.highlights} />
            <div className="mt-4 flex gap-5 text-sm">
              {p.links?.demo && (
                <a href={p.links.demo} target="_blank" rel="noreferrer" className={linkClass}>
                  Live demo
                </a>
              )}
              {p.links?.github && (
                <a href={p.links.github} target="_blank" rel="noreferrer" className={linkClass}>
                  Source code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

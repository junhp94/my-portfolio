import Section, { EntryHeader, Highlights } from "../components/Section"
import { experience } from "../data/profile"

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-10">
        {experience.map((job) => (
          <article key={job.role + job.org}>
            <EntryHeader title={job.role} subtitle={job.org} date={job.date} />
            <Highlights items={job.highlights} />
          </article>
        ))}
      </div>
    </Section>
  )
}

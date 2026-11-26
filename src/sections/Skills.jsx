import Section from "../components/Section"
import { skills } from "../data/profile"

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-[9rem_1fr]">
        {skills.map((group) => (
          <div key={group.category} className="contents">
            <dt className="text-sm font-medium text-faint sm:pt-px">{group.category}</dt>
            <dd className="-mt-3 text-ink sm:mt-0">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

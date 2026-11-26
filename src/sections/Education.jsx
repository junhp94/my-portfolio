import Section, { EntryHeader } from "../components/Section"

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-6">
        <div>
          <EntryHeader
            title="B.Sc. Computing Science"
            subtitle="Simon Fraser University"
            date="Jan 2023 – Dec 2025"
          />
          <p className="mt-1 text-sm text-muted">Burnaby, BC</p>
        </div>
        <EntryHeader title="AWS Certified Cloud Practitioner" date="Jan 2026" />
      </div>
    </Section>
  )
}

// Resume-style row: heading in a narrow left column on desktop, content on the right.
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-[11rem_1fr] md:gap-12 md:py-20">
        <h2 className="text-lg font-semibold tracking-tight text-ink md:sticky md:top-24 md:self-start">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}

// Title row shared by experience and project entries.
export function EntryHeader({ title, subtitle, date }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <h3 className="text-base font-semibold text-ink">
        {title}
        {subtitle && <span className="font-normal text-muted">, {subtitle}</span>}
      </h3>
      <p className="shrink-0 text-sm tabular-nums text-faint">{date}</p>
    </div>
  )
}

export function Highlights({ items }) {
  return (
    <ul className="mt-3 max-w-[68ch] list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-muted marker:text-faint">
      {items.map((h) => (
        <li key={h}>{h}</li>
      ))}
    </ul>
  )
}

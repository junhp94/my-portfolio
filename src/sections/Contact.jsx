import Section from "../components/Section"
import { profile } from "../data/profile"
import { GitHubIcon, LinkedInIcon } from "../components/Icons"

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[60ch] leading-relaxed text-muted">
        I'm open to software developer roles and happy to talk about any of these
        projects. Email is the best way to reach me.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-4 inline-block break-all text-xl font-medium text-accent underline decoration-accent/30 underline-offset-[6px] hover:decoration-accent sm:text-2xl"
      >
        {profile.email}
      </a>
      <div className="mt-6 flex flex-wrap gap-6 text-sm">
        <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-muted hover:text-ink">
          <GitHubIcon className="h-4 w-4" /> github.com/junhp94
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-muted hover:text-ink">
          <LinkedInIcon className="h-4 w-4" /> linkedin.com/in/junhp
        </a>
      </div>
    </Section>
  )
}

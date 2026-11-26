import heroImg from "../assets/hero.jpg"
import { profile } from "../data/profile"
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons"

const iconLink =
  "grid h-10 w-10 place-items-center rounded-md text-muted hover:bg-panel hover:text-ink"

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-5xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20">
      <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between md:gap-16">
        <div className="max-w-xl">
          <h1 className="text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg text-ink sm:text-xl">
            Software developer and SFU Computing Science graduate.
          </p>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">
            I build full-stack web and mobile apps: React frontends, Node.js APIs,
            and PostgreSQL or cloud backends. I like simple interfaces, solid
            backend logic, and shipping projects people actually use.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-accent px-5 py-2.5 font-medium text-white hover:bg-accent-strong"
            >
              View resume
            </a>
            <a
              href="#projects"
              className="rounded-md border border-line px-5 py-2.5 font-medium text-ink hover:border-faint"
            >
              See projects
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconLink}>
                <GitHubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconLink}>
                <LinkedInIcon />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className={iconLink}>
                <MailIcon />
              </a>
            </div>
          </div>
        </div>

        <img
          src={heroImg}
          alt={`Portrait of ${profile.name}`}
          width="1050"
          height="1440"
          className="w-36 shrink-0 rounded-lg object-cover object-top sm:w-44 md:w-60"
        />
      </div>
    </section>
  )
}

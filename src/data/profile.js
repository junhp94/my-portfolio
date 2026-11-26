// Contact details match the resume in public/resume.pdf.
export const profile = {
  name: "Jun Hyeok Park",
  email: "junhyeokpark94@gmail.com",
  github: "https://github.com/junhp94",
  linkedin: "https://www.linkedin.com/in/junhp",
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
}

export const experience = [
  {
    role: "IT Officer",
    org: "Real Fruit Bubble Tea",
    date: "Jun 2026 – Present",
    highlights: [
      "Provide primary IT support for 3 BC stores, replacing biweekly onsite support previously provided by Ontario technicians.",
      "Resolve about 90% of POS, payment terminal, internet, and network issues independently without escalation.",
      "Improved troubleshooting efficiency by 30% by organizing and labeling network cabling and mapping each store's network topology.",
      "Support onsite deployments, equipment changes, and system improvements, and give feedback on new applications and recurring IT issues.",
    ],
  },
  {
    role: "Backend Developer",
    org: "CJSF 90.1FM Radio",
    date: "Sep 2024 – Dec 2025",
    highlights: [
      "Developed and maintained TypeScript/Strapi backend services supporting 1,000+ daily recordings and 8 web features on CJSF's production website.",
      "Built and integrated 10+ REST API endpoints for React features, resolving frontend/backend data-flow issues and improving reliability.",
      "Supported Linux deployments and access control while troubleshooting production issues on a team of 3 developers.",
      "Wrote and maintained 3+ technical procedures in Confluence, reducing repeated troubleshooting and speeding up developer onboarding.",
    ],
  },
]

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "Kotlin", "SQL"],
  },
  { category: "Frontend", items: ["React", "Tailwind CSS", "HTML/CSS"] },
  { category: "Backend", items: ["Node.js", "Express"] },
  {
    category: "Tools & cloud",
    items: ["Git", "Docker", "AWS", "Firebase", "CI/CD"],
  },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "Firestore"] },
]

export const projects = [
  {
    title: "RegiSpot",
    date: "Nov 2026",
    tech: [
      "React 19",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Tailwind CSS",
      "GitHub Actions",
    ],
    highlights: [
      "Architected and deployed a full-stack group session registration app, migrating from AWS to a $0/month stack on GitHub Pages, Render, and Neon PostgreSQL.",
      "Prevented race conditions under concurrent signups using atomic SQL conditional updates and composite primary keys, with waitlists, recurring weekly schedules, and guest registration.",
      "Built custom JWT authentication (bcrypt, HS256) and role-based group access with crypto.randomInt 6-digit invite codes and per-group nicknames.",
      "Automated CI/CD via GitHub Actions, running PostgreSQL integration tests and scheduled /health keep-warm pings.",
    ],
    links: {
      github: "https://github.com/junhp94/RegiSpot",
      demo: "https://junhp94.github.io/RegiSpot/",
    },
  },
  {
    title: "RouteNode",
    date: "Nov 2025",
    tech: [
      "Kotlin",
      "Firebase Firestore",
      "Android Studio",
      "Google Maps API",
      "Places API",
    ],
    highlights: [
      "Built a full-stack Android app that generates personalized route recommendations and saves user favorites.",
      "Designed Firestore data models for routes, favorites, and geo-tagged map pins using GeoPoint.",
      "Implemented core Android architecture with Repository and ViewModel layers.",
      "Integrated Google Maps and Places APIs with reusable RecyclerView adapters.",
    ],
    links: {
      github: "https://github.com/mark2515/RouteNode",
      demo: "",
    },
  },
  {
    title: "Donation Payment System",
    date: "Oct 2025",
    tech: ["React", "Node.js", "Express", "Moneris Checkout"],
    highlights: [
      "Developed a secure full-stack donation platform with React frontend and Node/Express backend.",
      "Built backend APIs to generate Moneris Checkout preload tickets and validate requests.",
      "Integrated Moneris Hosted Paypage v2.00 (iOA mode) with secure iframe rendering.",
      "Implemented dynamic UI updates and smooth payment flow.",
    ],
    links: {
      github: "https://github.com/junhp94/Payment",
      demo: "",
    },
  },
]

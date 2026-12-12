export const siteConfig = {
  name: "Mayne Russel A. Marasigan",
  displayName: "Mayne Russel",
  lastName: "Marasigan",
  initials: "MR",
  title: "Information Technology Student & Developer",
  description:
    "Portfolio of Mayne Russel A. Marasigan, an Information Technology student at Leyte Normal University building offline-first and civic web systems.",
  accentColor: "#2448d8",
  availability: "Open to internships and junior developer roles",
  location: "Leyte, Philippines",
  intro:
    "I build practical web systems for real community needs — from offline attendance tools to public-service portals and bid workflows.",
  aboutMe: [
    "I'm an Information Technology student at Leyte Normal University who enjoys turning messy, real-world workflows into clear, dependable interfaces.",
    "I currently serve as Vice President of the Developmental Integrated Group of Information Technology Students (DIGITS). My recent work has focused on offline-first tools, civic information, and small-team product delivery.",
  ],
  social: {
    email: "",
    linkedin: "",
    twitter: "",
    github: "https://github.com/STR4T-coder",
    facebook: "https://www.facebook.com/share/1H95Q7QRXB/",
    instagram: "https://www.instagram.com/xiell1_/",
  },
  skills: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "HTML", "CSS"],
    },
    {
      label: "Frameworks & libraries",
      items: ["Astro", "React", "Tailwind CSS", "Hono"],
    },
    {
      label: "Platforms & tools",
      items: ["Cloudflare Workers", "Supabase", "Git & GitHub", "GitHub Actions"],
    },
    {
      label: "Practices",
      items: [
        "Offline-first PWAs",
        "Responsive interfaces",
        "Role-based access",
        "Code review",
      ],
    },
  ],
  projects: [
    {
      name: "Atenza",
      subtitle: "DIGITS QR Attendance System",
      role: "Team of 5",
      description:
        "An offline-capable QR attendance system designed for organizations with 1,000+ members. It supports event-specific QR codes, role-based access, and a self-contained attendance workflow.",
      note: "The repository is private; request access on GitHub.",
      image: "",
      imageAlt: "",
      stack: ["Astro", "React", "TypeScript", "Supabase", "Cloudflare Workers"],
      links: [
        {
          label: "Repository (request access)",
          href: "https://github.com/STR4T-coder/Atenza",
        },
      ],
    },
    {
      name: "BetterPalo",
      subtitle: "Community public-service portal",
      role: "Team of 5",
      description:
        "An unofficial, community-run portal that helps Palo residents find, understand, and verify public services using the municipality's Citizen's Charter. I co-own infrastructure and CI, serve as a second reviewer, and help verify transcribed service guides.",
      note: "",
      image: "/images/betterpalo-cedula.png",
      imageAlt:
        "BetterPalo service page showing requirements and steps for a public service.",
      stack: ["Astro", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
      links: [
        {
          label: "Live site",
          href: "https://betterpalo.betterpalogov.workers.dev",
        },
        {
          label: "Repository",
          href: "https://github.com/BetterPalo/BetterPalo",
        },
      ],
    },
    {
      name: "BidPilot Labs",
      subtitle: "Bid-preparation prototype",
      role: "Solo project",
      description:
        "A bid-preparation prototype for small janitorial, landscaping, and IT-services contractors. The demo uses mock tender data to show the bid dashboard and compliance checklist workflow.",
      note: "",
      image: "/images/bidpilot-dashboard.png",
      imageAlt:
        "BidPilot Labs prototype showing the bid dashboard and compliance workflow with mock data.",
      stack: ["Astro", "React", "TypeScript", "Tailwind CSS"],
      links: [
        {
          label: "Demo",
          href: "https://bidlabs.russelmarasigan6.workers.dev/app/",
        },
        {
          label: "Repository",
          href: "https://github.com/STR4T-coder/BidLabs",
        },
      ],
    },
  ],
  leadership: {
    role: "Vice President",
    organization:
      "Developmental Integrated Group of Information Technology Students (DIGITS)",
    description:
      "Serving as Vice President of DIGITS, the IT student organization at Leyte Normal University.",
  },
  education: {
    school: "Leyte Normal University",
    program: "Information Technology",
    status: "Undergraduate",
  },
};

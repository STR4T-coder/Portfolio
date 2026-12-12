export const siteConfig = {
  motion: { pause: 'Pause animations', resume: 'Resume animations' },
  name: "Mayne Russel A. Marasigan",
  displayName: "Mayne Russel",
  lastName: "Marasigan",
  initials: "MR",
  title: "Information Technology Student & Developer",
  description:
    "Portfolio of Mayne Russel A. Marasigan, an Information Technology student at Leyte Normal University building offline-first and civic web systems.",
  accentColor: "#c1afff",
  availability: "Open to internships and junior developer roles",
  location: "Leyte, Philippines",
  intro:
    "I’m an IT student at Leyte Normal University building offline attendance tools, public service guides, and software for small contractors.",
  aboutMe: [
    "I'm an Information Technology student at Leyte Normal University who enjoys turning messy, real-world workflows into clear, dependable interfaces.",
    "I currently serve as Vice President of the Developmental Integrated Group of Information Technology Students (DIGITS). My recent work has focused on offline-first tools, civic information, and small-team product delivery.",
  ],
  social: {
    email: "russelmarasigan6@gmail.com",
    linkedin: "",
    twitter: "",
    github: "https://github.com/STR4T-coder",
    facebook: "https://www.facebook.com/share/1H95Q7QRXB/",
    instagram: "https://www.instagram.com/xiell1_/",
  },
  resume: { file: 'Mayne-Marasigan-Resume.pdf', view: 'View résumé ↗', label: 'Download résumé ↓', compact: 'Save PDF ↓' },
  mobileName: 'Russel Marasigan',
  mobileAvailability: 'Open to internships & junior roles',
  previewZoom: 'Zoom screenshot',
  belt: { label: 'Daily drivers', title: 'Tools I work with', tools: ['Astro','React','TypeScript','Tailwind CSS','Supabase','Cloudflare','Python','Docker','GitHub','PostgreSQL','Git'] },
  activity: {
    repos: 'Public repositories', pinned: 'Pinned', stars: 'Stars', more: 'More repositories',
    title: 'GitHub Activity', link: 'View GitHub profile ↗', period: 'in the last year',
    single: 'contribution', plural: 'contributions',
  },
  skills: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "Java", "HTML", "CSS"],
    },
    {
      label: "Web & mobile",
      items: ["Astro", "React", "Tailwind CSS", "React Native"],
    },
    {
      label: "Backend & databases",
      items: ["FastAPI", "Hono", "Laravel", "Supabase", "PostgreSQL", "MySQL"],
    },
    {
      label: "Cloud & infrastructure",
      items: ["Cloudflare Workers", "Docker", "Linux", "GitHub Actions"],
    },
    {
      label: "Development tools",
      items: ["Git & GitHub", "Cursor", "Claude Code", "Codex", "OpenCode"],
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
      manual: true,
      slug: 'atenza',
      problem: 'Officers need to keep checking people in when a venue loses internet access, without recording the same person twice.',
      solution: 'Students generate an event-specific QR code. An officer scans it with a camera. The system records attendance offline and checks for duplicate scans in the same session.',
      contribution: 'I worked on the five-person team that built the DIGITS attendance system.',
      name: "Atenza",
      simulation: {
        title: "Offline check-in · Simulation",
        ready: "Ready for a sample QR code",
        done: "✓ Sample attendance recorded offline",
        start: "Simulate scan",
        reset: "Reset simulation",
      },
      subtitle: "DIGITS QR Attendance System",
      role: "Team of 5",
      description:
        "An offline-capable QR attendance system designed for organizations with 1,000+ members. It supports event-specific QR codes, role-based access, and a self-contained attendance workflow.",
      note: "Only collaborators with access can open this repository.",
      image: "",
      imageAlt: "",
      stack: ["Astro", "React", "TypeScript", "Supabase", "Cloudflare Workers"],
      links: [
        {
          label: "Private repository",
          href: "https://github.com/STR4T-coder/Atenza",
        },
      ],
    },
    {
      name: "BetterPalo",
      slug: 'betterpalo',
      problem: 'Before applying for a cedula, a resident needs to know where to go, what to bring, and how much to pay. Finding those details in the full Citizen’s Charter takes time.',
      solution: 'Search for “cedula” and open the Community Tax Certificate guide. It lists the issuing office, requirements, fees, and application steps. A source link and verification date let residents check the details.',
      contribution: 'I share responsibility for infrastructure and continuous integration. I also review changes and check transcribed guides against their sources.',
      preview: '/services/cedula/',
      subtitle: "Community public-service portal",
      role: "Team of 5",
      description:
        "An unofficial, community-run portal that helps residents of Palo, Leyte, find and verify public service information from the municipality’s Citizen’s Charter.",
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
      slug: 'bidpilot-labs',
      problem: 'A small contractor responding to a government bid needs to track deadlines, required documents, and unfinished sections across a lengthy request for proposals.',
      solution: 'Select a sample tender to review the due date, contract value, and drafting progress. Open the compliance checklist to identify which requirements still need work.',
      contribution: 'I built the prototype independently, including the bid dashboard and compliance checklist for janitorial, landscaping, and IT services scenarios.',
      preview: '/app/',
      mockData: true,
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
  details: {
    view: 'View project', back: 'Back to projects', problem: 'The problem', solution: 'How it works',
    contribution: 'My contribution', stack: 'Technology stack', updated: 'Last repository push',
    next: 'Next project', portfolio: 'Developer portfolio',
  },
  sync: {
    skip: ['STR4T-coder/STR4T-coder','STR4T-coder/Portfolio'],
    pinned: 'Pinned project', code: 'Repository', live: 'Live site', demo: 'Demo',
    mock: 'Mock data', fallback: 'Explore the source code and documentation on GitHub.',
    alt: 'Website preview',
  },
  leadership: {
    role: "Vice President",
    organization:
      "Developmental Integrated Group of Information Technology Students (DIGITS)",
    description:
      "I currently serve as Vice President of DIGITS at Leyte Normal University. Previously, I served as Supreme Student Council President at St. Mary’s Academy of Palo Inc. (2023–2024).",
  },
  education: {
    school: "Leyte Normal University",
    program: "Information Technology",
    status: "Dean’s List",
  },
};

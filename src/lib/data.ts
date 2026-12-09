/* ============================================================
   YOUR CONTENT LIVES HERE
   ------------------------------------------------------------
   Edit the values below to make the whole site yours. Every
   page reads from this file, so you rarely need to touch the
   components. Replace the placeholder text, links, and lists.
   ============================================================ */

export const site = {
  name: "Fletcher Moore",
  role: "Your Professional Title",
  tagline:
    "A short, punchy one-liner about who you are and the value you bring.",
  location: "City, State",
  email: "fletcherjmoore14@gmail.com",
  socials: {
    github: "https://github.com/yourhandle",
    linkedin: "https://linkedin.com/in/yourhandle",
    twitter: "https://x.com/yourhandle",
  },
};

export const portfolioIntro = "Explore my projects, career experience, and the skills behind my work.";

/* ---------------- HOME highlights ---------------- */
export const homeStats: { label: string; value: string }[] = [
  { label: "Years experience", value: "5+" },
  { label: "Projects shipped", value: "20+" },
  { label: "Certifications", value: "4" },
  { label: "Cups of coffee", value: "∞" },
];

/* ---------------- PROFESSIONAL ---------------- */

export const careerGoals =
  "I’m looking for work that brings IT operations and software development together. I want to build internal tools and automate repetitive work for the teams that keep systems running.";

export type Job = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
};

export const experience: Job[] = [
  {
    company: "The Escape Game",
    title: "IT Systems Coordinator",
    period: "Sep 2024 – Present",
    summary:
      "Support retail locations and corporate teams across multiple sites, with a focus on network infrastructure, endpoint management, and internal automation.",
    highlights: [
      "Provide Tier 1 and Tier 2 support for hardware, software, and network issues, both on-site and remotely through ConnectWise ScreenConnect.",
      "Maintain UniFi firewalls, access points, and switches across locations. Use Mosyle and NinjaOne to manage devices and audit software updates and available storage.",
      "Build internal tools with Python, JavaScript, Node.js, and Google Apps Script to automate device audits, onboarding, and offboarding.",
      "Track computers, tablets, and network hardware, and write troubleshooting guides for technicians and end users.",
    ],
  },
  {
    company: "Nashville Software School",
    title: "Software Developer Apprentice",
    period: "Jan 2024 – Jan 2025",
    summary: "Completed a part-time full-stack web development bootcamp.",
    highlights: [
      "Built applications with JavaScript, React, Next.js, C#, .NET, and Bootstrap.",
      "Planned application architecture through whiteboarding, dependency maps, and entity-relationship diagrams.",
      "Tracked work in GitHub Projects and Issues and collaborated through Git branches.",
    ],
  },
  {
    company: "The Escape Game",
    title: "Assistant Manager",
    period: "Nov 2023 – Sep 2024",
    summary:
      "Supported the general manager with hiring and coached a team of 15 to 20 on service and hospitality standards.",
    highlights: [
      "Checked that games were running as intended and handled maintenance when components malfunctioned.",
      "Kept confidential records organized.",
    ],
  },
  {
    company: "The Escape Game",
    title: "Trainer",
    period: "Started Jan 2023",
    location: "Nashville, TN",
    summary:
      "Trained teammates for new roles and took responsibility for preparing them to work independently.",
    highlights: [],
  },
  {
    company: "The Escape Game",
    title: "Team Leader",
    period: "Started Oct 2022",
    location: "Nashville, TN",
    summary:
      "Led shifts, coached teammates, and helped maintain a consistent guest experience.",
    highlights: [
      "Coordinated game starts and team breaks and handled opening and closing duties.",
      "Oversaw cash and inventory routines, handled guest concerns, and addressed minor game maintenance.",
    ],
  },
  {
    company: "The Escape Game",
    title: "Guest Experience Specialist",
    period: "Started Jul 2022",
    location: "Nashville, TN",
    summary:
      "Welcomed and checked in guests and served as the point of contact between the lobby and the game team.",
    highlights: [
      "Booked reservations, assisted walk-in guests, and coordinated game start times with staff behind the scenes.",
      "Answered questions by phone and helped resolve guest concerns.",
    ],
  },
  {
    company: "The Escape Game",
    title: "Game Guide",
    period: "Started Jun 2021",
    location: "Nashville, TN",
    summary:
      "Guided guests through escape rooms and adapted the experience to each group.",
    highlights: [
      "Introduced the game, monitored play, offered hints, and recapped the experience afterward.",
      "Operated game controls, checked room components, and reset each room for the next group.",
    ],
  },
];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  link?: string;
  repo?: string;
  accent: "violet" | "magenta" | "cyan" | "lime";
};

export const projects: Project[] = [
  {
    name: "Deck Vault",
    blurb:
      "A front-end capstone for trading card collectors to post and track cards, manage their listings, and organize collections into decks.",
    tags: ["React", "JavaScript", "CSS", "Bootstrap", "Firebase"],
    link: "https://deckvault.netlify.app/",
    repo: "https://github.com/FletcherJMoore/DeckVault",
    accent: "violet",
  },
];

export type Credential = {
  title: string;
  issuer: string;
  year: string;
  type: "education" | "certification";
};

export const credentials: Credential[] = [
  {
    title: "Full Stack Web Development Bootcamp",
    issuer: "Nashville Software School",
    year: "Jan 2024 – Jan 2025",
    type: "education",
  },
  {
    title: "High School Diploma",
    issuer: "Abeka Academy",
    year: "2018–2022",
    type: "education",
  },
  {
    title: "API Testing Path",
    issuer: "Postman Academy",
    year: "",
    type: "certification",
  },
  {
    title: "API Fundamentals Student Expert",
    issuer: "Postman Academy",
    year: "",
    type: "certification",
  },
];

export type SkillGroup = { category: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    category: "Software development",
    skills: ["JavaScript", "Python", "C#", "SQL", "HTML", "CSS", "React", "Next.js", "Node.js", ".NET", "Bootstrap"],
  },
  {
    category: "Endpoint and identity management",
    skills: ["Mosyle", "NinjaOne", "Microsoft Entra", "Microsoft Azure", "Google Workspace", "Microsoft 365", "1Password"],
  },
  {
    category: "Networking and security",
    skills: ["UniFi", "Cisco Meraki", "Cloudflare", "Mimecast"],
  },
  {
    category: "Help desk and remote support",
    skills: ["Zendesk", "ConnectWise ScreenConnect"],
  },
  {
    category: "Development tools",
    skills: ["Postman", "Git", "GitHub"],
  },
  {
    category: "Operating systems",
    skills: ["macOS", "Windows", "Linux (Arch and Ubuntu)"],
  },
];

/* ---------------- PERSONAL ---------------- */

export const aboutMe =
  "Outside of work, I like to play guitar, draw, and spend time in my home lab. I also make time for the gym and unwind with video games.";

export type Interest = {
  emoji: string;
  title: string;
  description: string;
};

export const hobbies: Interest[] = [
  {
    emoji: "🎸",
    title: "Music and guitar",
    description: "Music is a passion of mine. I love playing guitar and hope to build a collection of my own someday.",
  },
  {
    emoji: "🖥️",
    title: "Home labbing",
    description: "I use my home lab to build my IT skills, from self-hosting a Minecraft server to experimenting with home networking.",
  },
  {
    emoji: "🏋️",
    title: "Going to the gym",
    description: "Going to the gym is my go-to way to stay active.",
  },
  {
    emoji: "✏️",
    title: "Drawing",
    description: "I like to draw in my spare time.",
  },
  {
    emoji: "🎮",
    title: "Video games",
    description: "I play games like Grand Theft Auto 6 and Fortnite for fun.",
  },
];

export const funFacts: string[] = [];

/* ---------------- CONTACT ---------------- */

export const contactMethods: {
  label: string;
  value: string;
  href: string;
  icon: "mail" | "linkedin" | "github" | "location";
}[] = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: "mail",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/yourhandle",
    href: site.socials.linkedin,
    icon: "linkedin",
  },
  {
    label: "GitHub",
    value: "github.com/yourhandle",
    href: site.socials.github,
    icon: "github",
  },
  {
    label: "Location",
    value: site.location,
    href: "#",
    icon: "location",
  },
];

/**
 * All site content lives here. Edit this file to update the site.
 * A link that is `null` is left off the page.
 */

export type Role = {
  /** Short label above the company name. */
  label: string;
  title: string;
  company: string;
  note?: string;
  /** Company website. The company name links to it. */
  url?: string;
  /** Short initials shown in the company tile. */
  mark: string;
  start: string;
  end: string;
  /** Tools and areas named in this role's points. */
  stack: string[];
  /** A caption for the illustration beside this role. */
  scene: string;
  points: string[];
};

export type Project = {
  name: string;
  subtitle: string;
  stack: string[];
  /** Shown as a status chip, for example "Building". */
  status?: string;
  points: string[];
  /** A short heading for each point, in the same order. */
  pointTitles?: string[];
  /** The path one agent action takes, shown as a diagram. */
  flow?: {
    title: string;
    /** The status each step shows while the animated run passes through it. */
    steps: { name: string; detail: string; status: string; waiting?: string }[];
  };
  controls?: { name: string; items: string[] }[];
  /** Optional link. Nothing is shown while it is null. */
  url: string | null;
};

/** The places skills were used, shown as the ends of the skills pipeline. */
export type Destination = "tese.io" | "TGB Infotech" | "Helixa";

export type SkillGroup = {
  name: string;
  skills: string[];
  /** Where these skills were used. */
  usedIn: string;
  /** The same, as pipeline destinations. */
  usedAt: Destination[];
};

export type Education = {
  title: string;
  place: string;
  year: string;
  result: string;
  /** A score out of 10. Entries that have one are shown large, with a bead scale. */
  score?: number;
};

export const profile = {
  /** Date of your last content change. Search engines read it. */
  updated: "2026-12-27",
  name: "Sugato Goswami",
  title: "Forward Deployed Engineer | Full Stack Developer | AI/LLM Integration",
  experienceLine: "3 years of experience",
  availability:
    "Open to remote, hybrid and on-site roles. Willing to relocate within India and internationally.",
  summary: [
    "Forward Deployed Engineer and Full Stack Developer with three years of experience building production web applications in React.js, Next.js, TypeScript, Node.js and MongoDB, now at tese.io, an ESG and sustainability data platform.",
    "Works with client teams to get the platform running on their own data: tenant and access setup, system integrations, and resolving adoption blockers.",
    "Previous product work covers EdTech, OTT and media, AI-powered applications and ESG reporting dashboards. Also building a multi-tenant AI agent platform using the Model Context Protocol (MCP) and OAuth 2.1.",
  ],
  location: "Burnpur, West Bengal, India",
  email: "sugatogoswami2023@gmail.com",
  phone: "+91 90645 15502",
  cvPath: "/Sugato-Goswami-CV.pdf",
  links: {
    linkedin: "https://linkedin.com/in/sugato-goswami-452ab61b4" as string | null,
    // Not in the CV. Add your URL to show a GitHub button in the contact section.
    github: null as string | null,
  },
  seo: {
    title: "Sugato Goswami | Forward Deployed Engineer & Full Stack Developer",
    description:
      "Sugato Goswami is a Forward Deployed Engineer and Full Stack Developer in India, working with React.js, Next.js, Node.js, AI agents and MCP. Open to relocate.",
  },
};

export const experience: Role[] = [
  {
    label: "Current role",
    title: "Forward Deployed Engineer",
    company: "tese.io",
    note: "ESG and sustainability data platform",
    url: "https://tese.io/",
    mark: "t",
    start: "December 2026",
    end: "Present",
    stack: [
      "Client onboarding",
      "ESG data collection",
      "Reporting frameworks",
      "REST APIs",
      "JSON data pipelines",
      "MCP",
      "OAuth 2.1",
    ],
    scene: "Illustration: a client onboarding plan and its integrations.",
    points: [
      "Work directly with client sustainability, finance and IT teams to onboard them onto tese.io, from tenant, user and role setup through to their first reporting cycle.",
      "Configure ESG data collection, reporting frameworks and metric catalogues to match each client's reporting scope.",
      "Build and support integrations between client systems and the platform using REST APIs, JSON data pipelines and the platform's OAuth 2.1-secured MCP access for AI assistants.",
      "Reproduce customer issues, propose fixes and pass prioritised feedback to product and engineering.",
    ],
  },
  {
    label: "Previous role",
    title: "Front-End Developer",
    company: "TGB Infotech",
    mark: "TGB",
    start: "December 2023",
    end: "December 2026",
    stack: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3/SCSS",
      "Node.js",
      "REST APIs",
      "Git",
      "Agile",
    ],
    scene:
      "Illustration: the kinds of product built, ESG reporting, learning and streaming.",
    points: [
      "Built and maintained web applications in React.js, Next.js, JavaScript (ES6+), HTML5 and CSS3/SCSS, with Node.js for backend integration, across several client products.",
      "Developed ESG dashboards, analytics views and sustainability reporting screens that turned large datasets into charts and tables business users could act on.",
      "Built front ends for AI-powered applications, EdTech learning platforms and OTT/digital media products, covering streaming, content management and user engagement.",
      "Maintained a shared set of reusable components and a consistent state management approach used across products.",
      "Integrated REST APIs with backend teams; improved page performance, accessibility and cross-device behaviour.",
      "Worked in Agile sprints with designers, backend developers and QA, using Git-based code review and release workflows.",
    ],
  },
];

export const projects: Project[] = [
  {
    name: "Helixa",
    subtitle: "Multi-Tenant AI Agent Platform",
    stack: ["Next.js", "TypeScript", "MongoDB", "MCP", "OAuth 2.1"],
    status: "Building",
    pointTitles: ["Agents with human approval", "LLM model router", "Secure tool access"],
    points: [
      "Platform where organisations connect their own applications and assign work to AI agents (assistant, onboarding and operations agents), with humans approving any write action.",
      "Built an LLM model router with data-classification rules, so sensitive data only goes to approved models, plus task boards, run history, approvals and per-tenant budgets.",
      "Implemented an OAuth 2.1 MCP client (PKCE, token refresh, scoped read-only access) and short-lived HMAC-signed tokens for agent tool calls into tenant systems.",
    ],
    flow: {
      title: "How an agent's action stays under control",
      steps: [
        {
          name: "Agent",
          detail: "An assistant, onboarding or operations agent takes on a task.",
          status: "Task received",
        },
        {
          name: "Model router",
          detail:
            "Data-classification rules send sensitive data only to approved models.",
          status: "Model approved",
        },
        {
          name: "Human approval",
          detail: "A person approves any write action.",
          status: "Approved",
          waiting: "Waiting for a person",
        },
        {
          name: "Signed tool call",
          detail: "A short-lived, HMAC-signed token authorises the call.",
          status: "Token signed",
        },
        {
          name: "Tenant system",
          detail: "The organisation's own connected application.",
          status: "Call delivered",
        },
      ],
    },
    controls: [
      {
        name: "Access",
        items: ["OAuth 2.1 with PKCE", "Token refresh", "Scoped read-only access"],
      },
      { name: "Data", items: ["Data-classification rules", "Approved models only"] },
      { name: "Oversight", items: ["Approvals", "Run history", "Task boards"] },
      { name: "Tenancy", items: ["Per-tenant budgets", "Own applications connected"] },
    ],
    url: null,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Front-End",
    usedIn: "Used at TGB Infotech across EdTech, OTT, AI-powered and ESG products.",
    usedAt: ["TGB Infotech"],
    skills: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "SCSS",
      "Responsive Design",
      "State Management",
      "Data Visualisation",
    ],
  },
  {
    name: "Back-End and Data",
    usedIn: "Used for backend integration at TGB Infotech, and to build Helixa.",
    usedAt: ["TGB Infotech", "Helixa"],
    skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "JSON"],
  },
  {
    name: "AI and Integration",
    usedIn:
      "Used in Helixa's model router and MCP client, and in client integrations at tese.io.",
    usedAt: ["Helixa", "tese.io"],
    skills: [
      "LLM Integration",
      "AI Agents",
      "Model Context Protocol (MCP)",
      "OAuth 2.1",
      "PKCE",
      "JWT",
      "API Integration",
      "API Security",
    ],
  },
  {
    name: "Client-Facing",
    usedIn: "Used at tese.io with sustainability, finance and IT teams.",
    usedAt: ["tese.io"],
    skills: [
      "Customer Onboarding",
      "Requirements Gathering",
      "Solution Design",
      "Technical Troubleshooting",
      "Stakeholder Communication",
    ],
  },
  {
    name: "Tools and Practices",
    usedIn:
      "Used at TGB Infotech in Agile sprints with Git-based code review and releases.",
    usedAt: ["TGB Infotech"],
    skills: [
      "Git",
      "GitHub",
      "Agile/Scrum",
      "Web Accessibility",
      "Performance Optimisation",
      "Claude Code",
      "Cursor",
      "ChatGPT",
    ],
  },
];

/** The ends of the skills pipeline, top to bottom. */
export const destinations: { name: Destination; kind: string; detail: string }[] = [
  { name: "TGB Infotech", kind: "Previous role", detail: "Front-End Developer" },
  { name: "Helixa", kind: "Personal project", detail: "Multi-Tenant AI Agent Platform" },
  { name: "tese.io", kind: "Current role", detail: "Forward Deployed Engineer" },
];

export const education: Education[] = [
  {
    title:
      "Bachelor of Technology (B.Tech), Applied Electronics and Instrumentation Engineering",
    place: "Asansol Engineering College (MAKAUT)",
    year: "2023",
    result: "CGPA 8.77 / 10",
    score: 8.77,
  },
  {
    title: "Class XII (CBSE)",
    place: "Burnpur Riverside School",
    year: "2019",
    result: "63.8%",
  },
  {
    title: "Class X (CBSE)",
    place: "Burnpur Riverside School",
    year: "2017",
    result: "79.8%",
  },
];

/** Section headings and the one line under each. */
export const sections = {
  experience: {
    title: "Experience",
    description:
      "Three years building production web applications, now alongside client teams.",
    /** The summary row above the roles. Every value is from the CV. */
    facts: [
      { value: "3 years", label: "Building production web applications" },
      { value: "2 companies", label: "tese.io and TGB Infotech" },
      { value: "4 product areas", label: "ESG, EdTech, OTT and media, AI-powered apps" },
      { value: "Client-facing", label: "With sustainability, finance and IT teams" },
    ],
  },
  projects: {
    title: "Projects",
    description: "What I build outside client work.",
  },
  skills: {
    title: "Skills",
    description: "Each skill group, piped into the roles and project where it was used.",
  },
  education: { title: "Education", description: "Engineering degree and schooling." },
  contact: {
    title: "Contact",
    description: "Email is the quickest way to reach me.",
  },
};

export const nav = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

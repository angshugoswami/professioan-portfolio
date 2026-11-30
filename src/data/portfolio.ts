/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit this one file to update the entire website.
 *  Every fact below is taken from Sugato Goswami's CV
 *  (public/cv/Sugato-Goswami-CV.pdf). Fields marked `TODO` are missing from
 *  the CV and are hidden in the UI until filled in.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { Building2, Code2, Gauge, Globe2, Home, Layers, Plane, PlugZap, Sparkles, Wifi } from "lucide-react";

import type {
  EducationItem,
  ExperienceItem,
  Profile,
  Project,
  Service,
  SkillGroup,
  Stat,
  WorkMode,
} from "./types";

export const profile: Profile = {
  name: "Sugato Goswami",
  firstName: "Sugato",
  headline: "Full Stack Developer | Front End Specialist",
  cvTitle: "Front-End Developer",
  valueProposition:
    "I build scalable, responsive and accessible web applications with React.js and Next.js — clean, maintainable code that serves real business goals.",
  summary: [
    "Dedicated, results-driven Front-End Developer with 3 years of professional experience at TGB INFOTECH, specialising in HTML, CSS (SCSS), JavaScript, React.js and Next.js, with hands-on Node.js experience for backend integration.",
    "I develop scalable, responsive and user-friendly web applications with a focus on component-based architecture, performance optimisation, API integration and seamless user experiences.",
  ],
  workStyle:
    "Proficient in Git and collaborative workflows, I write clean, maintainable and efficient code that follows modern best practices. I work in Agile teams alongside cross-functional and backend colleagues — with a strong passion for UI/UX and continuous learning.",
  email: "sugatogoswami2023@gmail.com",
  phone: "+91 90645 15502",
  phoneHref: "tel:+919064515502",
  location: "Burnpur, West Bengal",
  country: "India",
  timezone: { label: "IST", iana: "Asia/Kolkata", offset: "UTC+05:30" },
  photo: {
    src: "/images/sugato-goswami.jpg",
    alt: "Portrait of Sugato Goswami, Full Stack Developer and Front End Specialist",
    width: 896,
    height: 1195,
  },
  cv: {
    href: "/cv/Sugato-Goswami-CV.pdf",
    fileName: "Sugato-Goswami-Front-End-Developer-CV.pdf",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sugato-goswami-452ab61b4",
      icon: "linkedin",
    },
    // TODO: add your GitHub profile, e.g. { label: "GitHub", href: "https://github.com/<username>", icon: "github" },
    { label: "Email", href: "mailto:sugatogoswami2023@gmail.com", icon: "mail" },
  ],
};

export const openToWork = {
  badge: "Open to Work · Worldwide",
  headline: "Ready to join your team — anywhere in the world.",
  description:
    "I'm actively looking for my next role and I'm open to opportunities in any country: remote, hybrid or on-site. I'm ready to relocate and welcome visa sponsorship.",
};

export const stats: Stat[] = [
  { value: "3", label: "Years experience", detail: "TGB INFOTECH · Dec 2023 – Present" },
  { value: "6", label: "Product domains", detail: "EdTech, AI, OTT, ESG, analytics & dashboards" },
  { value: "8.77", label: "B.Tech CGPA", detail: "Asansol Engineering College (MAKAUT)" },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Scalable, responsive, component-based UI.",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "HTML",
      "CSS (SCSS)",
      "Responsive Web Design",
      "Component-Based Development",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Reliable data flow between services and UI.",
    skills: ["Node.js", "REST API Integration", "JSON Data Handling"],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Working with application data.",
    skills: ["MongoDB (Basic to Intermediate)"],
  },
  {
    id: "ai-tools",
    label: "AI-Powered Dev Tools",
    description: "Tools that speed up how I build.",
    skills: ["ChatGPT", "Claude", "Cursor AI", "Antigravity AI"],
  },
  {
    id: "competencies",
    label: "Core Competencies",
    description: "How I deliver value on a team.",
    skills: [
      "Front-End Development",
      "API Integration",
      "State Management",
      "Performance Optimization",
      "Scalable Application Development",
      "Problem Solving",
      "Team Collaboration",
      "Continuous Learning & Adaptability",
    ],
  },
  {
    id: "practices",
    label: "Practices",
    description: "Standards I follow on every project.",
    skills: ["Git", "Agile", "UI/UX Best Practices", "Accessibility", "Clean, Maintainable Code"],
  },
];

export const experience: ExperienceItem[] = [
  {
    company: "TGB INFOTECH",
    role: "Front-End Developer",
    start: "Dec 2023",
    end: "Present",
    startISO: "2023-12",
    duration: "3 yrs",
    summary:
      "Building scalable, responsive web applications across education, AI, OTT media, ESG and analytics.",
    highlights: [
      {
        text: "Developed and maintained scalable, responsive and high-performance web applications using React.js, Next.js, JavaScript, HTML, CSS (SCSS) and Node.js.",
        emphasis: ["React.js, Next.js, JavaScript, HTML, CSS (SCSS) and Node.js"],
      },
      {
        text: "Built and optimised user interfaces for Educational Platforms, enhancing learning experiences through intuitive and interactive designs.",
        emphasis: ["Educational Platforms"],
      },
      {
        text: "Designed and implemented modern front-end solutions for AI-powered applications, focusing on usability, data visualisation and seamless user interactions.",
        emphasis: ["AI-powered applications"],
      },
      {
        text: "Contributed to OTT platforms and digital media solutions, creating responsive interfaces for content management, streaming and user engagement.",
        emphasis: ["OTT platforms and digital media solutions"],
      },
      {
        text: "Worked on ESG (Environmental, Social and Governance) platforms, developing dashboards, analytics views and sustainability reporting interfaces.",
        emphasis: ["ESG (Environmental, Social and Governance) platforms"],
      },
      {
        text: "Developed Reporting and Analytics Tools, transforming complex datasets into clear, actionable and user-friendly visualisations.",
        emphasis: ["Reporting and Analytics Tools"],
      },
      {
        text: "Integrated REST APIs and collaborated closely with backend teams to ensure efficient data flow and application performance.",
        emphasis: ["REST APIs"],
      },
      {
        text: "Followed best practices in UI/UX, accessibility, responsive design, version control (Git) and component-based architecture to deliver maintainable, scalable solutions.",
      },
      {
        text: "Participated in Agile development processes, collaborating with cross-functional teams to deliver high-quality products within project timelines.",
        emphasis: ["Agile"],
      },
    ],
    stack: ["React.js", "Next.js", "JavaScript", "HTML", "SCSS", "Node.js", "REST APIs", "Git"],
  },
];

export const projects: Project[] = [
  {
    slug: "educational-platforms",
    title: "Educational Platforms",
    category: "EdTech · Client work",
    featured: true,
    summary: "Intuitive, interactive learning interfaces that enhance the learning experience.",
    problem: "Learning products need interfaces that are intuitive, engaging and work on every device.",
    solution:
      "Built and optimised user interfaces with React.js and Next.js, using intuitive and interactive designs to enhance learning experiences.",
    highlights: [
      {
        title: "Intuitive, interactive design",
        text: "Built and optimised user interfaces for educational platforms, enhancing learning experiences through intuitive and interactive designs.",
      },
      {
        title: "Responsive & accessible",
        text: "Followed UI/UX, accessibility and responsive-design best practices with component-based architecture.",
      },
    ],
    stack: ["React.js", "Next.js", "JavaScript", "HTML", "SCSS", "REST APIs"],
    palette: [1, 2],
    availability: "Client work · details on request",
  },
  {
    slug: "ai-powered-applications",
    title: "AI-Powered Applications",
    category: "AI · Client work",
    featured: false,
    summary: "Modern front-ends for AI products, built for usability and clear data visualisation.",
    problem: "AI-powered products need interfaces that make complex output usable and easy to understand.",
    solution:
      "Designed and implemented modern front-end solutions focusing on usability, data visualisation and seamless user interactions.",
    highlights: [
      {
        title: "Usability first",
        text: "Modern front-end solutions for AI-powered applications with seamless user interactions.",
      },
      {
        title: "Data visualisation",
        text: "Clear visualisation of application data for end users.",
      },
    ],
    stack: ["React.js", "Next.js", "JavaScript", "REST APIs"],
    palette: [7, 4],
    availability: "Client work · details on request",
  },
  {
    slug: "ott-media-solutions",
    title: "OTT Platforms & Media Solutions",
    category: "Media · Client work",
    featured: false,
    summary: "Responsive interfaces for content management, streaming and user engagement.",
    problem:
      "Media platforms need responsive interfaces for managing content, streaming and keeping users engaged.",
    solution:
      "Contributed to OTT platforms and digital media solutions, creating responsive interfaces for content management, streaming and user engagement.",
    highlights: [
      {
        title: "Content management",
        text: "Responsive interfaces for managing digital media content.",
      },
      {
        title: "Streaming & engagement",
        text: "Interfaces for streaming and user engagement across devices.",
      },
    ],
    stack: ["React.js", "Next.js", "JavaScript", "SCSS"],
    palette: [3, 8],
    availability: "Client work · details on request",
  },
  {
    slug: "esg-platforms",
    title: "ESG Platforms",
    category: "ESG · Client work",
    featured: false,
    summary: "Dashboards, analytics views and sustainability reporting interfaces.",
    problem: "ESG teams need complex sustainability data presented clearly enough to act on.",
    solution:
      "Worked on ESG (Environmental, Social and Governance) platforms, developing dashboards, analytics views and sustainability reporting interfaces.",
    highlights: [
      {
        title: "Dashboards & analytics",
        text: "Dashboards and analytics views for ESG data.",
      },
      {
        title: "Sustainability reporting",
        text: "Reporting interfaces for environmental, social and governance metrics.",
      },
    ],
    stack: ["React.js", "Next.js", "JavaScript", "JSON", "REST APIs"],
    palette: [6, 1],
    availability: "Client work · details on request",
  },
  {
    slug: "reporting-analytics-tools",
    title: "Reporting & Analytics Tools",
    category: "Analytics · Client work",
    featured: false,
    summary: "Complex datasets turned into clear, actionable visualisations.",
    problem: "Stakeholders need large, complex datasets turned into insight they can act on.",
    solution:
      "Developed reporting and analytics tools that transform complex datasets into clear, actionable and user-friendly visualisations.",
    highlights: [
      {
        title: "Actionable visualisation",
        text: "Clear, user-friendly visualisations of complex datasets.",
      },
      {
        title: "Efficient data flow",
        text: "REST API integration in close collaboration with backend teams.",
      },
    ],
    stack: ["React.js", "Next.js", "JavaScript", "REST APIs"],
    palette: [2, 5],
    availability: "Client work · details on request",
  },
];

export const domains = [
  "Educational Platforms",
  "AI-Powered Applications",
  "OTT Platforms & Media Solutions",
  "ESG (Environmental, Social & Governance) Platforms",
  "Reporting & Analytics Tools",
  "Dashboard Development & Data Visualization",
];

export const education: EducationItem[] = [
  {
    title: "B.Tech, Applied Electronics & Instrumentation Engineering (AEIE)",
    institution: "Asansol Engineering College (MAKAUT)",
    period: "2023",
    detail: "CGPA 8.77",
  },
  {
    title: "Class XII (CBSE)",
    institution: "Burnpur Riverside School",
    period: "2019",
    detail: "63.8%",
  },
  {
    title: "Class X (CBSE)",
    institution: "Burnpur Riverside School",
    period: "2017",
    detail: "79.8%",
  },
];

/** TODO: add certifications here — the section renders automatically when this list is non-empty. */
export const certifications: { title: string; issuer: string; year: string; url?: string }[] = [];

export const services: Service[] = [
  {
    title: "Front-End Development",
    description:
      "Scalable, user-friendly React.js and Next.js applications built on component-based architecture.",
    icon: Code2,
    tags: ["React.js", "Next.js", "JavaScript"],
  },
  {
    title: "Full-Stack Web Apps",
    description: "Front-end features backed by Node.js integration, REST APIs and MongoDB.",
    icon: Layers,
    tags: ["Node.js", "MongoDB", "REST APIs"],
  },
  {
    title: "AI-Powered Application UIs",
    description:
      "Modern front-ends for AI-powered products, focused on usability, data visualisation and seamless interactions.",
    icon: Sparkles,
    tags: ["Usability", "Data visualisation"],
  },
  {
    title: "Performance Optimisation",
    description: "Faster, high-performance applications with efficient data flow and optimised rendering.",
    icon: Gauge,
    tags: ["Performance", "Scalability"],
  },
  {
    title: "Responsive UI Implementation",
    description: "Responsive, accessible interfaces that follow UI/UX best practices on every screen size.",
    icon: Globe2,
    tags: ["Responsive", "Accessibility", "SCSS"],
  },
  {
    title: "API Integration",
    description: "REST API integration and JSON data handling in close collaboration with backend teams.",
    icon: PlugZap,
    tags: ["REST APIs", "JSON"],
  },
];

export const workModes: WorkMode[] = [
  { title: "Remote", description: "Async-friendly, documented, always reachable.", icon: Wifi },
  { title: "Hybrid", description: "The best of focused and in-person time.", icon: Building2 },
  { title: "On-site", description: "Happy to sit with your team, anywhere.", icon: Home },
  {
    title: "Relocation",
    description: "Ready to move to any country — visa sponsorship welcome.",
    icon: Plane,
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

export const allNavItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "services", label: "Services" },
  { id: "availability", label: "Availability" },
  { id: "contact", label: "Contact" },
] as const;

export const seoKeywords = [
  "Sugato Goswami",
  "Front End Developer",
  "Full Stack Developer",
  "Software Engineer",
  "Web Developer",
  "React.js Developer",
  "Next.js Developer",
  "JavaScript",
  "HTML",
  "CSS",
  "SCSS",
  "Node.js",
  "REST APIs",
  "MongoDB",
  "Responsive Design",
  "Accessibility",
  "Component-Based Architecture",
  "State Management",
  "Performance Optimization",
  "Git",
  "Agile",
  "Remote",
  "Open to Relocation",
  "Open to Work Worldwide",
];

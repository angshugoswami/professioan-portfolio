import {
  Accessibility,
  BadgeCheck,
  Blocks,
  Bot,
  Braces,
  Code2,
  Database,
  Gauge,
  GraduationCap,
  LayoutTemplate,
  Lightbulb,
  MessagesSquare,
  MonitorSmartphone,
  Orbit,
  Palette,
  PlugZap,
  Server,
  SquareKanban,
  Target,
  TrendingUp,
  Users,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";

import type { BrandIconName } from "./brand-icons";

/**
 * Icon for each skill: a real brand logo where one exists, otherwise a line
 * icon. Keys must match the skill names in `skillGroups` (portfolio.ts).
 * Unknown skills fall back to a neutral code icon.
 */
export type SkillIconSpec =
  { kind: "brand"; name: BrandIconName } | { kind: "lucide"; icon: LucideIcon; tint?: string };

export const skillIcons: Record<string, SkillIconSpec> = {
  // Frontend
  "React.js": { kind: "brand", name: "react" },
  "Next.js": { kind: "brand", name: "nextjs" },
  JavaScript: { kind: "brand", name: "javascript" },
  HTML: { kind: "brand", name: "html5" },
  "CSS (SCSS)": { kind: "brand", name: "sass" },
  "Responsive Web Design": { kind: "lucide", icon: MonitorSmartphone, tint: "var(--tese-color-chart-2)" },
  "Component-Based Development": { kind: "lucide", icon: Blocks, tint: "var(--tese-color-chart-7)" },
  // Backend
  "Node.js": { kind: "brand", name: "nodejs" },
  "REST API Integration": { kind: "lucide", icon: Webhook, tint: "var(--tese-color-chart-4)" },
  "JSON Data Handling": { kind: "brand", name: "json" },
  // Databases
  "MongoDB (Basic to Intermediate)": { kind: "brand", name: "mongodb" },
  // AI-powered dev tools
  ChatGPT: { kind: "lucide", icon: MessagesSquare, tint: "#10A37F" },
  Claude: { kind: "brand", name: "claude" },
  "Cursor AI": { kind: "brand", name: "cursor" },
  "Antigravity AI": { kind: "lucide", icon: Orbit, tint: "var(--tese-color-chart-2)" },
  // Core competencies
  "Front-End Development": { kind: "lucide", icon: Code2, tint: "var(--tese-color-chart-1)" },
  "API Integration": { kind: "lucide", icon: PlugZap, tint: "var(--tese-color-chart-5)" },
  "State Management": { kind: "lucide", icon: Workflow, tint: "var(--tese-color-chart-7)" },
  "Performance Optimization": { kind: "lucide", icon: Gauge, tint: "var(--tese-color-chart-3)" },
  "Scalable Application Development": { kind: "lucide", icon: TrendingUp, tint: "var(--tese-color-chart-6)" },
  "Problem Solving": { kind: "lucide", icon: Lightbulb, tint: "var(--tese-color-chart-5)" },
  "Team Collaboration": { kind: "lucide", icon: Users, tint: "var(--tese-color-chart-2)" },
  "Continuous Learning & Adaptability": {
    kind: "lucide",
    icon: GraduationCap,
    tint: "var(--tese-color-chart-4)",
  },
  // Practices
  Git: { kind: "brand", name: "git" },
  Agile: { kind: "lucide", icon: SquareKanban, tint: "var(--tese-color-chart-6)" },
  "UI/UX Best Practices": { kind: "lucide", icon: Palette, tint: "var(--tese-color-chart-4)" },
  Accessibility: { kind: "lucide", icon: Accessibility, tint: "var(--tese-color-chart-2)" },
  "Clean, Maintainable Code": { kind: "lucide", icon: BadgeCheck, tint: "var(--tese-color-chart-1)" },
};

/** Icon for each skill-category tab (keyed by `SkillGroup.id`). */
export const skillGroupIcons: Record<string, LucideIcon> = {
  frontend: LayoutTemplate,
  backend: Server,
  databases: Database,
  "ai-tools": Bot,
  competencies: Target,
  practices: Braces,
};

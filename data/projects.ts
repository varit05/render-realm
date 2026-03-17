export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "analytics-dashboard",
    title: "Analytics Dashboard",
    summary: "A real-time dashboard for product and growth metrics.",
    description:
      "Built a multi-tenant analytics dashboard with role-based permissions, custom KPI cards, and event drill-downs.",
    stack: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    href: "https://example.com/dashboard",
    repo: "https://github.com/your-handle/analytics-dashboard"
  },
  {
    slug: "ai-notes",
    title: "AI Notes",
    summary: "A markdown-first knowledge app with semantic search.",
    description:
      "Designed a note-taking product with local-first editing, vector search, and smart summaries for long-form writing.",
    stack: ["Next.js", "MDX", "OpenAI API", "Drizzle"],
    repo: "https://github.com/your-handle/ai-notes"
  }
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

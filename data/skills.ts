export type Skill = {
  name: string;
  category: string;
  level: number; // 0-100
  description: string;
  projects: number;
};

export const skillCategories = [
  "Frontend",
  "Backend",
  "Database",
  "Cloud",
  "DevOps",
  "AI/ML",
  "Automation",
  "Mobile",
  "CMS",
] as const;

export const radar = [
  { label: "Frontend", value: 95 },
  { label: "Backend", value: 92 },
  { label: "Database", value: 86 },
  { label: "Cloud", value: 84 },
  { label: "DevOps", value: 80 },
  { label: "AI/ML", value: 90 },
  { label: "CMS / E-Commerce", value: 88 },
];

export const skills: Skill[] = [
  { name: "React", category: "Frontend", level: 96, description: "Component architecture, performance tuning, RSC.", projects: 40 },
  { name: "Next.js", category: "Frontend", level: 95, description: "App Router, ISR, edge rendering, SEO.", projects: 32 },
  { name: "TypeScript", category: "Frontend", level: 94, description: "Strict typing, generics, type-safe APIs.", projects: 45 },
  { name: "Node.js", category: "Backend", level: 93, description: "High-throughput APIs, streams, workers.", projects: 38 },
  { name: "Express", category: "Backend", level: 90, description: "REST design, middleware, auth flows.", projects: 30 },
  { name: "Python", category: "AI/ML", level: 88, description: "Data pipelines, ML services, scripting.", projects: 22 },
  { name: "PostgreSQL", category: "Database", level: 89, description: "Schema design, indexing, query optimization.", projects: 28 },
  { name: "MongoDB", category: "Database", level: 84, description: "Document modeling, aggregation pipelines.", projects: 18 },
  { name: "Redis", category: "Database", level: 83, description: "Caching, queues, rate limiting, pub/sub.", projects: 20 },
  { name: "Docker", category: "DevOps", level: 87, description: "Multi-stage builds, compose, CI images.", projects: 26 },
  { name: "AWS", category: "Cloud", level: 84, description: "ECS, Lambda, S3, RDS, CloudFront.", projects: 19 },
  { name: "Firebase", category: "Cloud", level: 82, description: "Auth, Firestore, functions, hosting.", projects: 14 },
  { name: "OpenAI", category: "AI/ML", level: 91, description: "Function calling, embeddings, fine-tuning.", projects: 17 },
  { name: "Claude", category: "AI/ML", level: 89, description: "Agentic workflows, tool use, long context.", projects: 12 },
  { name: "LangChain", category: "AI/ML", level: 85, description: "RAG pipelines, agents, evaluators.", projects: 11 },
  { name: "Git", category: "DevOps", level: 95, description: "Trunk-based flow, rebasing, release tags.", projects: 50 },
  { name: "GitHub", category: "DevOps", level: 93, description: "Actions CI/CD, code review automation.", projects: 50 },
  { name: "UX / Motion", category: "Frontend", level: 85, description: "Framer Motion, animations, and intuitive layouts.", projects: 25 },
  { name: "SEO / Web Vitals", category: "Frontend", level: 80, description: "Lighthouse optimization, speed, and semantic markup.", projects: 20 },
  { name: "DevOps basics", category: "DevOps", level: 75, description: "CI/CD setups, hosting platforms, and deployment workflows.", projects: 15 },
  { name: "WordPress", category: "CMS", level: 90, description: "Custom templates, plugin development, and site management.", projects: 20 },
  { name: "Shopify", category: "CMS", level: 85, description: "Liquid templating, store configuration, and API integration.", projects: 12 },
];

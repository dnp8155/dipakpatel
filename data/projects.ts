export type Project = {
  title: string;
  category: "Full-stack" | "Frontend" | "Web Apps";
  description: string;
  result: string;
  stack: string[];
  image: string;
  demo: string;
  github: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "RD Enterprise",
    category: "Full-stack",
    description:
      "RD Enterprise is a manufacturing firm specializing in industrial filter bags used for dust collection, air pollution control, and filtration systems.",
    result: "+42% conversion uplift",
    stack: ["Next.js", "TailwindCSS", "Node.js API", "Stripe"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
    featured: true,
  },
  {
    title: "Maa Sales & Service",
    category: "Full-stack",
    description:
      "Maa Sales and Service is an automobile service enterprise specializing in engine regeneration (engine reconditioning/overhauling) for diesel and petrol engines.",
    result: "Multi-tenant ready",
    stack: ["React", "Framer Motion", "REST APIs"],
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
    featured: true,
  },
  {
    title: "BioData Generator",
    category: "Full-stack",
    description:
      "The Bio Data Maker is a full-stack web application that allows users to create, edit, preview, and download professional bio-data in a structured format.",
    result: "Tiny template",
    stack: ["Next.js", "Styled Components", "Nodemailer"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
    featured: true,
  },
  {
    title: "NovaCRM",
    category: "Full-stack",
    description:
      "Multi-tenant CRM platform with realtime pipelines, role-based access and usage-based billing.",
    result: "Scaled to 12k monthly active users with 99.98% uptime.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "AWS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "PromptForge",
    category: "Web Apps",
    description:
      "LLM workflow builder with prompt versioning, evaluation harness and one-click API deployment.",
    result: "Cut prompt iteration time by 70% for 40+ teams.",
    stack: ["Next.js", "Python", "OpenAI", "LangChain", "Docker"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "FactoryOS",
    category: "Full-stack",
    description:
      "Modular manufacturing ERP covering inventory, procurement, production planning and finance.",
    result: "Replaced 4 legacy tools and saved ~$180k/year in licenses.",
    stack: ["React", "Node.js", "PostgreSQL", "Docker", "AWS"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "FlowPilot",
    category: "Web Apps",
    description:
      "No-code automation engine connecting 60+ APIs with branching logic and AI-powered steps.",
    result: "Processes 2M+ workflow runs per month.",
    stack: ["Node.js", "Redis", "TypeScript", "Claude", "Docker"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "Lumen Analytics",
    category: "Web Apps",
    description:
      "Privacy-first web analytics dashboard with realtime charts and anomaly detection.",
    result: "Sub-50ms query latency on 100M+ events.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Firebase"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "FitTrack Mobile",
    category: "Frontend",
    description:
      "Cross-platform fitness app with AI coaching plans, offline sync and wearable integrations.",
    result: "4.8 rating across 50k+ installs.",
    stack: ["React", "TypeScript", "Firebase", "OpenAI"],
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
  },
  {
    title: "ts-api-kit",
    category: "Frontend",
    description:
      "Type-safe REST toolkit: schema validation, OpenAPI generation and typed clients from one source.",
    result: "1.4k GitHub stars, used in 300+ projects.",
    stack: ["TypeScript", "Node.js", "Git", "GitHub"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
    demo: "https://example.com",
    github: "https://github.com",
  },
];

export const projectCategories = [
  "All",
  "Full-stack",
  "Frontend",
  "Web Apps",
] as const;

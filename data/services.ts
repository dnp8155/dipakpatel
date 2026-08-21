export type Service = {
  title: string;
  description: string;
  benefits: string[];
};

export const services: Service[] = [
  {
    title: "Full Stack Development",
    description: "End-to-end web applications with modern stacks, from database to pixel-perfect UI.",
    benefits: ["Type-safe codebases", "Scalable architecture", "95+ Lighthouse scores"],
  },
  {
    title: "AI Development",
    description: "LLM-powered products: agents, RAG pipelines, copilots and intelligent automation.",
    benefits: ["Production-grade reliability", "Cost-optimized inference", "Evaluation built in"],
  },
  {
    title: "ERP Development",
    description: "Custom ERP modules for inventory, finance, HR and production tailored to your workflow.",
    benefits: ["Replace legacy tools", "Automate back office", "Own your data"],
  },
  {
    title: "SaaS Development",
    description: "Multi-tenant SaaS platforms with billing, auth, analytics and admin tooling included.",
    benefits: ["Launch-ready in weeks", "Usage-based billing", "Enterprise security"],
  },
  {
    title: "API Development",
    description: "Robust REST and realtime APIs with OpenAPI docs, versioning and typed SDKs.",
    benefits: ["Sub-100ms latency", "Generated client SDKs", "Battle-tested auth"],
  },
  {
    title: "Automation Solutions",
    description: "Workflow automation that connects your tools and removes repetitive manual work.",
    benefits: ["Save 100s of hours", "AI-powered steps", "Full observability"],
  },
  {
    title: "Consulting",
    description: "Architecture reviews, AI strategy and technical due diligence for teams and investors.",
    benefits: ["Actionable roadmaps", "Risk assessment", "Hands-on pairing"],
  },
];

export type Service = {
  title: string;
  description: string;
  benefits: string[];
};

export const services: Service[] = [
  {
    title: "Web & App Development",
    description:
      "Modern websites, e-commerce storefronts, cross-platform mobile apps (Android/iOS), and UI/UX design built for speed.",
    benefits: ["Custom web & mobile apps", "E-commerce & CMS platforms", "Pixel-perfect UI/UX"],
  },
  {
    title: "Custom Software, SaaS & ERP",
    description:
      "End-to-end CRM, ERP, GST/POS billing, and multi-tenant SaaS platforms tailored to your business workflow.",
    benefits: ["Custom CRM & dashboards", "Billing, inventory & GST", "Launch-ready MVP engineering"],
  },
  {
    title: "AI, Gen-AI & Automation",
    description:
      "Intelligent chatbots, workflow & approval automation, WhatsApp/email hooks, and IoT automation systems.",
    benefits: ["AI agents & chatbots", "CRM & billing automation", "Save 100s of manual hours"],
  },
  {
    title: "Cloud, DevOps & Security",
    description:
      "AWS/GCP/Azure infrastructure, CI/CD pipelines, database management, cybersecurity VAPT, and compliance audits.",
    benefits: ["Cloud & DevOps pipelines", "VAPT & security hardening", "Hosting, SSL & email setup"],
  },
  {
    title: "Data, BI & API Integrations",
    description:
      "Robust REST/realtime APIs connecting payments, ERP, CRM, and WhatsApp alongside live Power BI & Looker dashboards.",
    benefits: ["Live KPI & BI dashboards", "Payment, ERP & CRM APIs", "ETL & data warehousing"],
  },
  {
    title: "Digital Marketing & Growth",
    description:
      "Data-backed SEO, performance marketing (Google & Meta Ads), social media, branding, and conversion optimization.",
    benefits: ["Global & local SEO", "Google & Meta Ads", "Branding & CRO audits"],
  },
  {
    title: "QA, Support & IT Consulting",
    description:
      "Manual & automated QA testing, ongoing application maintenance, IT infrastructure/AMC, and dedicated tech consulting.",
    benefits: ["QA & automation testing", "24/7 app maintenance & AMC", "Architecture & tech consulting"],
  },
];

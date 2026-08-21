export type Post = {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
};

export const posts: Post[] = [
  {
    title: "Building Clean React Interfaces That Stay Maintainable",
    excerpt: "Practical notes on components, state, styling, and keeping UI code understandable as projects grow.",
    date: "2026-05-18",
    readTime: "9 min",
    tag: "AI",
  },
  {
    title: "Next.js Performance Notes From Real Client Work",
    excerpt: "A practical checklist covering image strategy, routing, fonts, and third-party scripts.",
    date: "2026-04-02",
    readTime: "7 min",
    tag: "Development",
  },
  {
    title: "From Freelancer to Full-Stack Developer: Lessons From Shipped Projects",
    excerpt: "What client work teaches you about scoping, communication and building things that last.",
    date: "2026-02-21",
    readTime: "6 min",
    tag: "Career",
  },
];

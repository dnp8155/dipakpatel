export type Experience = {
  company: string;
  role: string;
  duration: string;
  achievements: string[];
  stack: string[];
  locationType?: string;
};

export type Education = {
  institution: string;
  degree: string;
  duration: string;
  description: string;
  locationType?: string;
};

export const experiences: Experience[] = [
  {
    company: "E-commerce",
    role: "Senior E-Commerce Executive",
    duration: "2025 - Present",
    locationType: "On Site",
    achievements: [
      "Owning design, implementation, and deployment of production-grade web apps and e-commerce experiences.",
      "Collaborating directly with founders and teams to ship measurable results.",
    ],
    stack: ["React", "Next.js", "TailwindCSS", "Node.js", "APIs"],
  },
  {
    company: "Freelancing",
    role: "Freelance Full-Stack Developer",
    duration: "2024 - 2025",
    locationType: "Remote",
    achievements: [
      "Freelance Full-Stack Developer experienced in HTML, CSS, JavaScript, React, Node.js, Express, and database systems such as MongoDB and MySQL.",
      "I build modern web applications with REST APIs, authentication, and responsive UI.",
      "I also provide maintenance, optimization, and feature upgrades for existing projects.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "MySQL", "REST APIs"],
  },
  {
    company: "Pragya Infotech",
    role: "Web Developer",
    duration: "2022 - 2024",
    locationType: "On-site",
    achievements: [
      "Developed and deployed 15+ WordPress websites, increasing client satisfaction by implementing custom plugins and optimizing site performance/database, reducing page load time by 30%.",
      "Collaborated with 3+ cross-functional teams to deliver projects on schedule and within budget.",
    ],
    stack: ["WordPress", "Angular", "JavaScript", "Laravel", "PHP"],
  },
  {
    company: "Freelance",
    role: "App Developer",
    duration: "2018 - 2022",
    locationType: "Remote",
    achievements: [
      "Architected full-stack solution with Java backend, integrated Firebase real-time database with MySQL, and implemented RESTful APIs using PHP.",
    ],
    stack: ["Java", "Android Studio", "Firebase", "PHP", "MySQL", "DBMS", "REST APIs", "XML", "JSON", "Git"],
  },
];

export const educationList: Education[] = [
  {
    institution: "B.E in Computer Engg",
    degree: "Bachelor of Engineering",
    duration: "2019 - 2022",
    locationType: "Offline",
    description: "Focused on computer science fundamentals, data structures, algorithms, and software engineering methodologies.",
  },
  {
    institution: "Computer Engineering - Diploma",
    degree: "Diploma in Engineering",
    duration: "2016 - 2019",
    locationType: "Offline",
    description: "Hands-on foundation in computer hardware, operating systems, database systems, and core programming concepts.",
  },
  {
    institution: "Web Developer - Agency",
    degree: "Agency Work",
    duration: "2017 - 2019",
    locationType: "On-site - Client work",
    description: "Delivered marketing sites, campaign landing pages, and dashboards for clients across retail, fintech, and education. Learned to move fast without sacrificing quality.",
  },
];

export const journey = [
  { year: "2016", title: "Started Diploma", text: "Began journey in Computer Engineering, learning core computing fundamentals." },
  { year: "2018", title: "App Developer", text: "Started freelancing, building mobile apps with Java and backend services." },
  { year: "2019", title: "Pursued B.E", text: "Enrolled in B.E in Computer Engineering to deepen theoretical knowledge." },
  { year: "2022", title: "Pragya Infotech", text: "Joined Pragya Infotech, deploying full-stack web apps and CMS solutions." },
  { year: "2024", title: "Independent Consultant", text: "Stepped into full-stack freelance consulting using React, Node, and APIs." },
  { year: "Now", title: "E-Commerce Expert", text: "Optimizing e-commerce growth and deploying production-grade web systems." },
];

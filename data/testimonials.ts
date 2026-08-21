export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Dipak rebuilt our web presence with a clean interface, faster pages, and a practical structure our team can maintain.",
    name: "Client Partner",
    role: "Founder",
    company: "RD Enterprise",
  },
  {
    quote:
      "The site felt professional from day one. He understood the automotive service business and translated it into a useful web experience.",
    name: "Operations Lead",
    role: "Manager",
    company: "Maa Sales & Service",
  },
  {
    quote:
      "The bio-data generator made a manual workflow simple, structured, and easy for users to complete without extra guidance.",
    name: "Project Reviewer",
    role: "Mentor",
    company: "Academic Project",
  },
  {
    quote:
      "Fast, communicative, and focused on shipping. Dipak kept the project moving without sacrificing quality.",
    name: "Freelance Client",
    role: "Product Owner",
    company: "Web App Project",
  },
];

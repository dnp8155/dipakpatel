"use client";

import { GitCommit, Globe, Medal, Package } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";

const achievements = [
  { icon: Package, label: "Projects Delivered", value: 20, suffix: "+" },
  { icon: GitCommit, label: "GitHub Contributions", value: 50, suffix: "+" },
  { icon: Globe, label: "Open Source Projects", value: 14, suffix: "" },
  { icon: Medal, label: "Certifications", value: 5, suffix: "+" },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionHeading eyebrow="Achievements" title="Numbers That Tell a Story" />
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {achievements.map((a, i) => (
          <Reveal key={a.label} delay={i * 0.07}>
            <div className="glass flex flex-col items-center p-6 text-center transition-shadow hover:glow">
              <a.icon size={22} className="mb-3 text-indigo-400" />
              <p className="font-display text-3xl font-bold text-white">
                <Counter to={a.value} suffix={a.suffix} />
              </p>
              <p className="mt-1 text-xs text-zinc-400">{a.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

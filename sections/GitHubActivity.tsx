"use client";

import { motion } from "framer-motion";
import { GitFork, Github, Star } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";

const WEEKS = 52;
const DAYS = 7;

// deterministic pseudo-random intensity so server and client render identically
function intensity(week: number, day: number) {
  const n = Math.sin(week * 12.9898 + day * 78.233) * 43758.5453;
  return Math.abs(n - Math.floor(n));
}

const levelClass = [
  "bg-white/5",
  "bg-indigo-900/70",
  "bg-indigo-700/80",
  "bg-indigo-500",
  "bg-indigo-300",
];

const repos = [
  { name: "ts-api-kit", desc: "Type-safe REST toolkit with OpenAPI generation.", stars: 1400, forks: 96 },
  { name: "agent-bench", desc: "Evaluation harness for LLM agents and tools.", stars: 820, forks: 54 },
  { name: "next-motion-starter", desc: "Next.js + Framer Motion + GSAP starter kit.", stars: 610, forks: 88 },
];

export default function GitHubActivity() {
  return (
    <section id="github" className="section">
      <SectionHeading
        eyebrow="Open Source"
        title="GitHub Activity"
        description="Consistent contributions and open-source work."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <Reveal className="glass overflow-x-auto p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Github size={16} /> Contribution graph
            </p>
            <p className="text-xs text-zinc-500">
              <Counter to={6400} suffix="+" /> contributions in the last year
            </p>
          </div>
          <div className="flex gap-[3px]" role="img" aria-label="GitHub contribution graph">
            {Array.from({ length: WEEKS }).map((_, w) => (
              <div key={w} className="flex flex-col gap-[3px]">
                {Array.from({ length: DAYS }).map((_, d) => {
                  const v = intensity(w, d);
                  const level = v < 0.25 ? 0 : v < 0.5 ? 1 : v < 0.7 ? 2 : v < 0.88 ? 3 : 4;
                  return (
                    <motion.span
                      key={d}
                      initial={{ opacity: 0, scale: 0.4 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: w * 0.008 }}
                      className={`h-[11px] w-[11px] rounded-[2px] ${levelClass[level]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-[11px] text-zinc-500">
            Less
            {levelClass.map((c) => (
              <span key={c} className={`h-[10px] w-[10px] rounded-[2px] ${c}`} />
            ))}
            More
          </div>
        </Reveal>

        <div className="space-y-4">
          {repos.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="glass block p-5 transition-shadow hover:glow"
              >
                <p className="font-mono text-sm font-semibold text-indigo-300">{r.name}</p>
                <p className="mt-1 text-xs text-zinc-400">{r.desc}</p>
                <div className="mt-3 flex gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Star size={12} className="text-amber-400" /> {r.stars.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={12} /> {r.forks}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

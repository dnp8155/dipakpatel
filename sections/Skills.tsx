"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { radar, skillCategories, skills } from "@/data/skills";
import { cn } from "@/lib/utils";

function RadarChart() {
  const size = 320;
  const center = size / 2;
  const maxR = center - 44;
  const n = radar.length;

  const point = (i: number, value: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (value / 100) * maxR;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)] as const;
  };

  const polygon = radar.map((d, i) => point(i, d.value).join(",")).join(" ");
  const rings = [25, 50, 75, 100];

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-sm" role="img" aria-label="Skill radar chart">
      {rings.map((r) => (
        <polygon
          key={r}
          points={radar.map((_, i) => point(i, r).join(",")).join(" ")}
          fill="none"
          stroke="rgba(148,163,184,0.28)"
        />
      ))}
      {radar.map((d, i) => {
        const [x, y] = point(i, 100);
        const [lx, ly] = point(i, 122);
        return (
          <g key={d.label}>
            <line x1={center} y1={center} x2={x} y2={y} stroke="rgba(148,163,184,0.28)" />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 text-[10px]">
              {d.label}
            </text>
          </g>
        );
      })}
      <motion.polygon
        points={polygon}
        fill="rgba(37,99,235,0.12)"
        stroke="#2563eb"
        strokeWidth="2"
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{ transformOrigin: "center" }}
      />
      {radar.map((d, i) => {
        const [x, y] = point(i, d.value);
        return <circle key={d.label} cx={x} cy={y} r="3.5" fill="#2563eb" />;
      })}
    </svg>
  );
}

export default function Skills() {
  const [active, setActive] = useState<string>("All");
  const [showAll, setShowAll] = useState<boolean>(false);
  
  const filtered = active === "All" ? skills : skills.filter((s) => s.category === active);
  const visibleSkills = showAll ? filtered : filtered.slice(0, 9);

  return (
    <section id="skills" className="section">
      <SectionHeading
        eyebrow="Skills"
        title="A Deep, Battle-Tested Toolkit"
        description="From pixel-perfect frontends to AI pipelines in production."
      />

      <div className="grid items-start gap-12 lg:grid-cols-[360px_1fr]">
        <Reveal className="glass flex justify-center p-6">
          <RadarChart />
        </Reveal>

        <div>
          <div className="mb-8 flex flex-wrap gap-2">
            {["All", ...skillCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActive(cat);
                  setShowAll(false);
                }}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm transition-colors",
                  active === cat
                    ? "border-blue-700 bg-blue-50 text-blue-700"
                    : "border-slate-200 text-slate-600 hover:border-blue-200 hover:text-blue-700"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
                whileHover={{ y: -5 }}
                className="glass p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold">
                    <Code2 size={16} className="text-blue-700" />
                    {skill.name}
                  </span>
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
                    {skill.category}
                  </span>
                </div>
                <p className="mb-4 text-xs text-zinc-400">{skill.description}</p>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-blue-700"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[11px] text-zinc-500">
                  <span>{skill.level}% proficiency</span>
                  <span>{skill.projects} projects</span>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length > 9 && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="glow rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:scale-105"
              >
                {showAll ? "Show Less" : "View All"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

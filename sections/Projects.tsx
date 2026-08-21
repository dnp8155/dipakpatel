"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, Search, Star } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import TiltCard from "@/components/TiltCard";
import { projectCategories, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export default function Projects() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const q = query.toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [category, query]);

  return (
    <section id="projects" className="section">
      <div
        aria-hidden
        className="absolute left-0 top-40 h-80 w-80 rounded-full bg-indigo-600/10 blur-[110px]"
      />
      <SectionHeading
        eyebrow="Projects"
        title="Selected Work That Shipped"
        description="Real products, real users, real results."
      />

      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                category === cat
                  ? "border-indigo-400 bg-indigo-500/20 text-white"
                  : "border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="glass flex items-center gap-2 px-4 py-2">
          <Search size={16} className="text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-44 bg-transparent text-sm outline-none placeholder:text-zinc-600"
            aria-label="Search projects"
          />
        </label>
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4 }}
            >
              <TiltCard className="group">
                <article className="glass overflow-hidden transition-shadow duration-300 group-hover:glow">
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`${p.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent" />
                    {p.featured && (
                      <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-indigo-500/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">
                        <Star size={10} /> Featured
                      </span>
                    )}
                    <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-wider text-zinc-300 backdrop-blur">
                      {p.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-zinc-400">{p.description}</p>
                    <p className="mt-3 text-xs font-medium text-emerald-400">{p.result}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex gap-3">
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-indigo-300 transition-colors hover:text-white"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-white"
                      >
                        <Github size={14} /> Source
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-zinc-500">No projects match your search.</p>
      )}
    </section>
  );
}

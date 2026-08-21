"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BotMessageSquare,
  Boxes,
  Cloud,
  Layers,
  Lightbulb,
  Workflow,
  Zap,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { services } from "@/data/services";

const icons = [Layers, BotMessageSquare, Boxes, Cloud, Zap, Workflow, Lightbulb];

export default function Services() {
  return (
    <section id="services" className="section">
      <div
        aria-hidden
        className="absolute right-10 top-32 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]"
      />
      <SectionHeading
        eyebrow="Services"
        title="What I Can Build For You"
        description="Production-grade engineering across the full product lifecycle."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass group flex flex-col p-6 transition-shadow hover:glow"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                <Icon size={20} />
              </span>
              <h3 className="font-display font-semibold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-zinc-400">{s.description}</p>
              <ul className="mt-4 space-y-1.5">
                {s.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs text-zinc-300">
                    <span className="h-1 w-1 rounded-full bg-emerald-400" /> {b}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-300 transition-all group-hover:gap-3 group-hover:text-white"
              >
                Start a project <ArrowRight size={14} />
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { journey } from "@/data/experience";

const stats = [
  { label: "Years of Experience", value: 3, suffix: "+" },
  { label: "Projects Delivered", value: 20, suffix: "+" },
  { label: "Technologies Mastered", value: 12, suffix: "" },
  { label: "Client Satisfaction", value: 100, suffix: "%" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading
        eyebrow="About & Background"
        title="Engineer with a design brain"
        description="A short story: I'm a full-stack web developer focused on building clean, reliable interfaces backed by robust APIs. From e-commerce to internal dashboards, I love turning complex problems into simple, intuitive experiences. I care deeply about performance, accessibility, and subtle details that make interfaces feel alive without being noisy."
      />

      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        {/* photo + stats */}
        <div className="space-y-6">
          <Reveal>
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-100 via-white to-blue-50 shadow-[0_24px_70px_-50px_rgba(15,23,42,0.5)]">
              <img 
                src="/pic3.jpg" 
                alt="Dipak Patel profile portrait" 
                className="absolute inset-0 h-full w-full object-cover" 
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="glass p-4 text-center">
                  <p className="font-display text-3xl font-bold text-slate-950">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* journey timeline */}
        <div>
          <Reveal>
            <p className="mb-8 max-w-2xl text-zinc-400">
              I turn complex problems into simple, intuitive experiences, with care for
              performance, accessibility, and subtle details that make interfaces feel alive.
            </p>
          </Reveal>

          <div className="relative">
            <div
              aria-hidden
              className="absolute left-0 top-5 hidden h-px w-full bg-slate-200 md:block"
            />
            <div className="grid gap-6 md:grid-cols-3">
              {journey.map((step, i) => (
                <motion.div
                  key={step.year}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="glass relative p-5"
                >
                  <span className="absolute -top-2 left-5 hidden h-4 w-4 rounded-full border-2 border-blue-600 bg-base md:block" />
                  <p className="font-mono text-sm text-blue-700">{step.year}</p>
                  <h3 className="mt-2 font-display font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{step.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

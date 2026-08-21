"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        eyebrow="Experience"
        title="Career Timeline"
        description="Roles where I shipped, scaled and led."
      />

      <div className="relative mx-auto max-w-3xl">
        <motion.div
          aria-hidden
          className="absolute left-4 top-0 w-px bg-slate-200 md:left-1/2"
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={`relative pl-12 md:w-1/2 md:pl-0 ${
                i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"
              }`}
            >
              <span
                className={`absolute left-4 top-2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-blue-200 bg-base ${
                  i % 2 === 0 ? "md:left-full md:translate-x-[-50%]" : "md:left-0 md:-translate-x-1/2"
                }`}
              >
                <Briefcase size={14} className="text-blue-700" />
              </span>

              <motion.div whileHover={{ y: -4 }} className="glass p-6">
                <p className="font-mono text-xs text-blue-700">{exp.duration}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{exp.role}</h3>
                <p className="text-sm text-zinc-400">{exp.company}</p>
                <ul className="mt-4 space-y-2">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex gap-2 text-sm text-zinc-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.stack.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

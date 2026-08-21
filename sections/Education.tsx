"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { educationList } from "@/data/experience";

export default function Education() {
  return (
    <section id="education" className="section bg-slate-50/10">
      <SectionHeading
        eyebrow="Education"
        title="Academic Journey"
        description="Foundational training and early agency experiences."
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
          {educationList.map((edu, i) => (
            <motion.article
              key={edu.institution}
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
                <GraduationCap size={14} className="text-blue-700" />
              </span>

              <motion.div whileHover={{ y: -4 }} className="glass p-6">
                <p className="font-mono text-xs text-blue-700">{edu.duration}</p>
                <h3 className="mt-1 font-display text-lg font-semibold">{edu.institution}</h3>
                <p className="text-sm text-zinc-400">{edu.degree}</p>
                {edu.locationType && (
                  <span className="mt-1 inline-block text-[10px] uppercase tracking-wider text-zinc-500 font-medium">
                    {edu.locationType}
                  </span>
                )}
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                  {edu.description}
                </p>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

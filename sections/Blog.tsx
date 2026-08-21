"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { posts } from "@/data/posts";

export default function Blog() {
  return (
    <section id="blog" className="section">
      <SectionHeading
        eyebrow="Blog"
        title="Latest Writing"
        description="Notes on AI engineering, web performance and building products."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((post, i) => (
          <motion.a
            key={post.title}
            href="#"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass group flex flex-col p-6 transition-shadow hover:glow"
          >
            <span className="mb-4 w-fit rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              {post.tag}
            </span>
            <h3 className="flex-1 font-display text-lg font-semibold leading-snug group-hover:gradient-text">
              {post.title}
            </h3>
            <p className="mt-3 text-sm text-zinc-400">{post.excerpt}</p>
            <div className="mt-5 flex items-center justify-between text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <CalendarDays size={12} /> {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={12} /> {post.readTime}
              </span>
              <ArrowUpRight
                size={16}
                className="text-blue-700 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

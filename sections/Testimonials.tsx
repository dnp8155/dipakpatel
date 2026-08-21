"use client";

import { Quote, UserRound } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="section overflow-hidden">
      <SectionHeading
        eyebrow="Testimonials"
        title="What Clients Say"
        description="Founders, CTOs and product leaders I have worked with."
      />

      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-base to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-base to-transparent"
        />

        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
          {doubled.map((t, i) => (
            <figure key={`${t.name}-${i}`} className="glass w-[340px] shrink-0 p-6 md:w-[420px]">
              <Quote size={20} className="mb-4 text-indigo-400" />
              <blockquote className="text-sm leading-relaxed text-zinc-300">{t.quote}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300">
                  <UserRound size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-zinc-500">
                    {t.role}, {t.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Twitter } from "lucide-react";

const nav = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#services", label: "Services" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { href: "https://github.com", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://x.com", icon: Twitter, label: "Twitter / X" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 py-14 md:flex-row md:justify-between md:px-10">
        <a href="#home" className="font-display text-lg font-bold">
          <span className="gradient-text">Dipak Patel</span>
        </a>

        <ul className="flex flex-wrap justify-center gap-6">
          {nav.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-zinc-400 transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="glass flex h-10 w-10 items-center justify-center !rounded-full text-zinc-400 transition-all hover:scale-110 hover:text-white"
            >
              <s.icon size={16} />
            </a>
          ))}
          <motion.a
            href="#home"
            aria-label="Back to top"
            whileHover={{ y: -3 }}
            className="glow flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
          >
            <ArrowUp size={16} />
          </motion.a>
        </div>
      </div>

      <p className="pb-8 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} Dipak Patel. Built with modern web tools.
      </p>
    </footer>
  );
}

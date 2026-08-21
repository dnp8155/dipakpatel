"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, Github, Linkedin, Twitter } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import HeroBackground from "@/components/three/HeroBackground";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden border-b border-slate-200/70 bg-slate-50/30">
      <HeroBackground />

      <div className="section relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 overflow-hidden rounded-full border-4 border-white shadow-xl h-24 w-24 ring-1 ring-slate-900/5"
        >
          <img 
            src="/pic1.png" 
            alt="Dipak Patel profile portrait" 
            className="h-full w-full object-cover" 
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-slate-700 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Open to collaborations
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl font-display text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl md:text-7xl leading-[1.1]"
        >
          Building <span className="text-blue-600">fast, elegant</span> experiences for the web.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-4 text-sm font-mono tracking-widest text-blue-600 uppercase"
        >
          Reusable design systems build
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl"
        >
          I craft modern, accessible web applications with an emphasis on performance, delightful motion, and clean architectures. This portfolio is a full-stack starter you can plug your own content into.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <MagneticButton
            href="#projects"
            className="bg-slate-900 text-[#ffffff] shadow-xl shadow-slate-900/10 hover:bg-slate-800 px-8 py-3.5 text-base font-medium transition-all"
          >
            View Selected Work
          </MagneticButton>
          <MagneticButton 
            href="#contact" 
            className="border border-slate-200 bg-white/80 backdrop-blur-sm text-slate-900 px-8 py-3.5 text-base font-medium hover:bg-slate-50 transition-all"
          >
            <Mail size={18} className="mr-2" /> Contact Me
          </MagneticButton>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 flex items-center justify-center gap-6 text-slate-400"
        >
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors p-2">
            <span className="sr-only">GitHub</span>
            <Github size={22} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-700 transition-colors p-2">
            <span className="sr-only">LinkedIn</span>
            <Linkedin size={22} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-sky-500 transition-colors p-2">
            <span className="sr-only">Twitter</span>
            <Twitter size={22} />
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-slate-400 hover:text-slate-900 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  );
}

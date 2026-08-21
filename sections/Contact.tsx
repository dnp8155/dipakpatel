"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Github, Linkedin, Mail, Phone, Send, Twitter } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const contactLinks = [
  { icon: Mail, label: "dipak.patel@example.com", href: "mailto:dipak.patel@example.com" },
  { icon: Linkedin, label: "linkedin.com/in/dipakpatel", href: "https://linkedin.com" },
  { icon: Github, label: "github.com/dipakpatel", href: "https://github.com" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const validate = (values = form): Errors => {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Enter a valid email";
    if (values.message.trim().length < 10) e.message = "Message must be at least 10 characters";
    return e;
  };

  const handleChange = (field: keyof typeof form) => (
    ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const next = { ...form, [field]: ev.target.value };
    setForm(next);
    if (errors[field]) setErrors(validate(next));
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setStatus("sending");
    // Wire this to your email API (e.g. /api/contact) in production.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors placeholder:text-zinc-600 focus:border-indigo-400 ${
      hasError ? "border-rose-500/60" : "border-white/10"
    }`;

  return (
    <section id="contact" className="section">
      <div
        aria-hidden
        className="absolute left-1/3 top-20 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]"
      />
      <SectionHeading
        eyebrow="Contact"
        title="Let us Build Something Great"
        description="Have a project in mind? I usually reply within 24 hours."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <Reveal className="glass p-8">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[320px] flex-col items-center justify-center text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                >
                  <CheckCircle2 size={64} className="text-emerald-400" />
                </motion.span>
                <h3 className="mt-5 font-display text-xl font-semibold">Message sent!</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Thanks for reaching out. I will get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-zinc-400">
                      Name
                    </label>
                    <input
                      id="name"
                      value={form.name}
                      onChange={handleChange("name")}
                      placeholder="Jane Doe"
                      className={inputClass(Boolean(errors.name))}
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-zinc-400">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      placeholder="jane@company.com"
                      className={inputClass(Boolean(errors.email))}
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-zinc-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange("message")}
                    placeholder="Tell me about your project..."
                    className={inputClass(Boolean(errors.message))}
                  />
                  {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
                </div>
                <motion.button
                  type="submit"
                  disabled={status === "sending"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="glow inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3 text-sm font-semibold text-white disabled:opacity-60"
                >
                  <Send size={15} />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>

        <div className="space-y-3">
          {contactLinks.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass flex items-center gap-3 px-5 py-4 text-sm text-zinc-300 transition-all hover:translate-x-1 hover:text-white"
              >
                <c.icon size={16} className="text-indigo-400" />
                {c.label}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

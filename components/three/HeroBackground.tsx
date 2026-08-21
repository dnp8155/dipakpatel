"use client";

export default function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8fafc_0%,#eef6ff_52%,#ffffff_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(191,219,254,0.55),transparent_32%),radial-gradient(circle_at_86%_14%,rgba(221,214,254,0.35),transparent_30%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-white" />
      <div className="absolute left-0 right-0 top-28 h-px bg-slate-200/70" />
      <div className="absolute left-[8%] top-0 h-full w-px bg-slate-200/45" />
      <div className="absolute right-[8%] top-0 h-full w-px bg-slate-200/45" />
    </div>
  );
}

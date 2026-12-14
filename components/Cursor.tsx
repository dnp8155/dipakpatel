"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 250, damping: 30 });
  const springY = useSpring(y, { stiffness: 250, damping: 30 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e: MouseEvent) => {
      setVisible(true);
      // Offset slightly so the mouse tip matches standard cursor hotspot
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement;
      setHovering(Boolean(target.closest("a, button, [data-cursor]")));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!visible) return null;

  return (
    <>
      {/* Inner Sleek Tech Arrow pointer */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-6 w-6"
        style={{ x, y, translateX: -2, translateY: -2 }}
        animate={{ scale: hovering ? 1.25 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_2px_8px_rgba(37,99,235,0.65)]"
        >
          <path
            d="M3 2V18.2L8.9 12.3L13.4 21.3L16.2 19.9L11.7 10.9L18.8 10.9L3 2Z"
            fill="#2563eb"
            stroke="#60a5fa"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Outer Glow Trail */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/40 bg-blue-500/5 shadow-[0_0_15px_rgba(59,130,246,0.25)]"
        style={{ x: springX, y: springY }}
        animate={{
          scale: hovering ? 1.9 : 1,
          opacity: hovering ? 0.9 : 0.6,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";

export function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : 950;
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: prefersReducedMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#101114] px-4"
        >
          {/* Ambient emerald glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            {/* Brand Wordmark */}
            <div className="flex items-center gap-1 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
              <span>{profile.brand.replace(".", "")}</span>
              <motion.span
                animate={
                  prefersReducedMotion
                    ? {}
                    : { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }
                }
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-emerald-500"
              >
                .
              </motion.span>
            </div>

            <p className="mt-2 font-mono text-xs uppercase tracking-[0.22em] text-[#A1A1AA]">
              {profile.title}
            </p>

            {/* Sleek Emerald Progress Bar */}
            <div className="mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-white/10 sm:w-56">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ originX: 0 }}
                className="h-full w-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-300 shadow-[0_0_14px_rgba(34,197,94,0.8)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

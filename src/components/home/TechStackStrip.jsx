"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { techStackStrip } from "@/data/skills";
import { FadeIn } from "@/components/ui/MotionPrimitives";

export function TechStackStrip() {
  const prefersReducedMotion = useReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section
      aria-label="Core technology stack"
      className="border-b border-white/[0.06] bg-[#131519]"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <FadeIn y={10}>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#71717A]">
              Core Stack
            </span>

            {prefersReducedMotion ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {techStackStrip.map((item) => (
                  <div
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#191B20] px-3 py-1.5 text-xs font-medium text-[#E4E4E7]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
              >
                <motion.div
                  className="flex w-max items-center gap-3"
                  animate={isPaused ? undefined : { x: ["0%", "-50%"] }}
                  transition={{
                    duration: 28,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  {[...techStackStrip, ...techStackStrip].map((item, index) => (
                    <div
                      key={`${item.name}-${index}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.07] bg-[#191B20] px-3.5 py-1.5 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

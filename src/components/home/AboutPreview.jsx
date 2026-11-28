import Link from "next/link";
import { ArrowRight, Code2, Layers, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";
import {
  FadeIn,
  HoverCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    icon: Layers,
    title: "Frontend Architecture",
    description:
      "Responsive, accessible interfaces in React, Next.js, TypeScript, and Tailwind CSS built for clarity and speed.",
  },
  {
    icon: Code2,
    title: "Backend & API Systems",
    description:
      "Scalable server architecture with Node.js, Express.js, MongoDB schemas, and third-party REST integrations.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Reliability",
    description:
      "Role-based access control, authentication flows, real-time messaging, and maintainable production codebases.",
  },
];

export function AboutPreview() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="About"
            title="End-to-End Engineering, From Architecture to Interface."
            description={profile.about.summary}
            actionLabel="Read full story"
            actionHref="/about"
          />
        </FadeIn>

        <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <HoverCard className="h-full">
                  <div className="card-surface card-surface-hover group h-full rounded-2xl p-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-[#F5F5F5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {pillar.description}
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <FadeIn delay={0.1} className="mt-8 md:hidden">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400"
          >
            <span>More about my background</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

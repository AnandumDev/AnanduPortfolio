import Link from "next/link";
import { ArrowRight, Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { FadeIn, HoverCard } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperiencePreview() {
  const current = experiences[0];
  if (!current) return null;

  return (
    <section className="border-t border-white/[0.06] bg-[#121317] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Experience"
            title="Professional Experience"
            description="Delivering production web software, third-party integrations, and scalable business workflows."
            actionLabel="View full experience"
            actionHref="/experience"
          />
        </FadeIn>

        <FadeIn delay={0.08} className="mt-10">
          <HoverCard>
            <div className="card-surface card-surface-hover rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#F5F5F5]">
                      {current.designation}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-emerald-400">
                      {current.company}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                      <MapPin className="h-3.5 w-3.5 text-[#71717A]" />
                      <span>{current.location}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#101114] px-3 py-1.5 text-[#D4D4D8]">
                    <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                    {current.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    {current.durationLabel}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {current.summary}
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {current.responsibilities.slice(0, 6).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
                <div className="flex flex-wrap gap-2">
                  {current.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-[#101114] px-2.5 py-1 text-xs text-[#A1A1AA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href="/experience"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300"
                >
                  <span>View timeline</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </HoverCard>
        </FadeIn>
      </div>
    </section>
  );
}

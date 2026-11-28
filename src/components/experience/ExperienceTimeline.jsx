import Link from "next/link";
import { ArrowRight, Building2, Calendar, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { ContactCTA } from "@/components/home/ContactCTA";

export function ExperienceTimeline({ hasResume = false }) {
  return (
    <>
      <section className="hero-ambient-glow border-b border-white/[0.06] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Professional Experience
            </div>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
              Building Real-World Business Web Applications
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Practical full-stack development experience across modern
              frontends, backend APIs, database workflows, and role-based
              applications.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#101114] transition-colors hover:bg-emerald-400"
              >
                <span>See Related Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <ResumeButton hasResume={hasResume} />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative pl-6 sm:pl-10">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-2 top-2 w-px bg-gradient-to-b from-emerald-500 via-emerald-500/40 to-transparent sm:left-3"
            />

            <StaggerGrid className="space-y-10">
              {experiences.map((exp) => (
                <StaggerItem key={exp.id}>
                  <article className="relative">
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[21px] top-6 flex h-4 w-4 items-center justify-center rounded-full border border-emerald-400 bg-[#101114] sm:-left-[34px]"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    </span>

                    <div className="card-surface rounded-2xl p-6 sm:p-8">
                      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 md:flex-row md:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                              {exp.employmentType}
                            </span>
                            <span className="rounded-full border border-white/10 bg-[#101114] px-3 py-1 text-xs text-[#D4D4D8]">
                              {exp.durationLabel}
                            </span>
                          </div>

                          <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#F5F5F5]">
                            {exp.designation}
                          </h2>

                          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#A1A1AA]">
                            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
                              <Building2 className="h-4 w-4" />
                              {exp.company}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-4 w-4 text-[#71717A]" />
                              {exp.period}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-4 w-4 text-[#71717A]" />
                              {exp.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="mt-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                        {exp.summary}
                      </p>

                      <div className="mt-7">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5]">
                          Key Responsibilities
                        </h3>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                          {exp.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 rounded-xl border border-white/[0.05] bg-[#101114]/65 p-3.5 text-sm leading-relaxed text-[#D4D4D8]"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 border-t border-white/[0.06] pt-5">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                          Technologies Used
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-white/[0.08] bg-[#101114] px-3 py-1.5 text-xs font-medium text-[#E4E4E7]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          <FadeIn delay={0.1} className="mt-14">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              Education
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {profile.about.education.map((edu) => (
                <div key={edu.degree} className="card-surface rounded-2xl p-6">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <h3 className="text-base font-semibold text-[#F5F5F5]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-[#A1A1AA]">
                        {edu.institution} · {edu.period}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

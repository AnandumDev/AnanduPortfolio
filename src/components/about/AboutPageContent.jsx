import Link from "next/link";
import { ArrowRight, Code2, Compass, Cpu, GraduationCap, Server } from "lucide-react";
import { profile } from "@/data/profile";
import { skillCategories, techStackStrip } from "@/data/skills";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ContactCTA } from "@/components/home/ContactCTA";

export function AboutPageContent({ hasProfilePhoto = false, hasResume = false }) {
  return (
    <>
      {/* Hero / Intro */}
      <section className="hero-ambient-glow border-b border-white/[0.06] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  About Me
                </div>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
                  {profile.about.headline}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                  {profile.about.summary}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#101114] transition-colors hover:bg-emerald-400"
                  >
                    <span>View Experience</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <ResumeButton hasResume={hasResume} />
                </div>
              </FadeIn>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <FadeIn delay={0.1} className="w-full max-w-[310px]">
                <ProfilePhoto hasProfilePhoto={hasProfilePhoto} variant="about" />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Developer Journey */}
      <section className="border-b border-white/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                Developer Journey
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                How I Evolved into Full-Stack Engineering
              </h2>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-3">
            {profile.about.journey.map((step, index) => (
              <StaggerItem key={step.title}>
                <div className="card-surface card-surface-hover h-full rounded-2xl p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs font-semibold text-emerald-400">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[#F5F5F5]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Frontend & Backend Expertise + Problem Solving Approach */}
      <section className="border-b border-white/[0.06] bg-[#121317] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Expertise */}
            <div className="lg:col-span-6">
              <FadeIn>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  Core Capabilities
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                  Frontend &amp; Backend Expertise
                </h2>

                <div className="mt-7 space-y-4">
                  <div className="card-surface rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                        <Code2 className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#F5F5F5]">
                        Frontend Architecture
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      Building clean, modular interfaces with React, Next.js App
                      Router, JavaScript, and Tailwind CSS — prioritizing
                      accessible markup, responsive layouts, and intuitive state
                      management for dashboards and customer-facing apps.
                    </p>
                  </div>

                  <div className="card-surface rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                        <Server className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#F5F5F5]">
                        Backend, APIs &amp; Databases
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      Engineering RESTful services in Node.js and Express.js,
                      structuring MongoDB schemas, implementing role-based
                      authorization, and connecting frontend workflows reliably to
                      server-side validation and database operations.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Problem Solving Approach */}
            <div className="lg:col-span-6">
              <FadeIn delay={0.08}>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  Working Philosophy
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                  My Approach to Solving Problems
                </h2>

                <div className="mt-7 space-y-4">
                  {profile.about.approach.map((item) => (
                    <div key={item.title} className="card-surface rounded-2xl p-6">
                      <div className="flex items-start gap-3">
                        <Compass className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                        <div>
                          <h3 className="text-base font-semibold text-[#F5F5F5]">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Interests & Full Stack */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  Focus Areas &amp; Stack
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
                  Technical Interests &amp; Capabilities
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400"
                  >
                    <Cpu className="h-3 w-3" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2">
            {skillCategories.map((cat) => (
              <StaggerItem key={cat.id}>
                <div className="card-surface rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <DynamicIcon name={cat.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F5F5F5]">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">{cat.subtitle}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-[#101114] px-3 py-1.5 text-xs text-[#E4E4E7]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeIn delay={0.1} className="mt-8">
            <div className="card-surface flex flex-wrap items-center gap-2.5 rounded-2xl p-5">
              <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                Daily Stack:
              </span>
              {techStackStrip.map((item) => (
                <span
                  key={item.name}
                  className="rounded-lg border border-white/[0.08] bg-[#101114] px-3 py-1.5 text-xs font-medium text-[#D4D4D8]"
                >
                  {item.name}
                </span>
              ))}
            </div>
          </FadeIn>

          {/* Education */}
          <FadeIn delay={0.12} className="mt-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              Academic Background
            </span>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
              Education
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {profile.about.education.map((edu) => (
                <div key={edu.degree} className="card-surface rounded-2xl p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[#F5F5F5]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm text-[#A1A1AA]">
                        {edu.institution}
                      </p>
                      <span className="mt-2 inline-block rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-400">
                        {edu.period}
                      </span>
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

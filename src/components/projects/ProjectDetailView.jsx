import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { ContactCTA } from "@/components/home/ContactCTA";
import { GitHubIcon } from "@/components/ui/SocialIcons";

export function ProjectDetailView({ project, nextProject }) {
  const hasLiveUrl = Boolean(project.links?.liveUrl);
  const hasGithubUrl = Boolean(project.links?.githubUrl);

  return (
    <>
      {/* Header */}
      <section className="hero-ambient-glow border-b border-white/[0.06] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-emerald-400"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Projects</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 bg-[#191B20] px-3 py-1 text-xs text-[#A1A1AA]">
                {project.status}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {project.tagline}
            </p>

            {/* Tech badges & links */}
            <div className="mt-7 flex flex-col justify-between gap-6 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-[#191B20] px-3 py-1.5 text-xs font-medium text-[#E4E4E7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {hasLiveUrl ? (
                  <a
                    href={project.links.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#101114] transition-colors hover:bg-emerald-400"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#191B20] px-4 py-2.5 text-xs text-[#A1A1AA]">
                    Live Demo: Private / On Request
                  </span>
                )}

                {hasGithubUrl ? (
                  <a
                    href={project.links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#191B20] px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-emerald-500/45 hover:text-emerald-400"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#191B20] px-4 py-2.5 text-xs text-[#A1A1AA]">
                    <GitHubIcon className="h-3.5 w-3.5 text-[#71717A]" />
                    Source: Private Repository
                  </span>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Screenshots */}
      <section className="border-b border-white/[0.06] bg-[#121317] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot, idx) => (
              <FadeIn key={shot.src} delay={idx * 0.08}>
                <figure className="card-surface overflow-hidden rounded-2xl">
                  <div className="relative aspect-[16/10] w-full bg-[#101114]">
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-white/[0.06] px-4 py-3 text-xs text-[#A1A1AA]">
                    {shot.caption}
                  </figcaption>
                </figure>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Case Study Sections */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Main Narrative */}
            <div className="space-y-8 lg:col-span-8">
              <FadeIn>
                <div className="card-surface rounded-2xl p-6 sm:p-8">
                  <h2 className="text-xl font-semibold text-[#F5F5F5]">
                    Project Overview
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {project.overview}
                  </p>
                </div>
              </FadeIn>

              <div className="grid gap-6 sm:grid-cols-2">
                <FadeIn>
                  <div className="card-surface h-full rounded-2xl p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <Lightbulb className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-[#F5F5F5]">
                      Problem Statement
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.problemStatement}
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.08}>
                  <div className="card-surface h-full rounded-2xl p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <Layers className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-[#F5F5F5]">
                      Solution
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.solution}
                    </p>
                  </div>
                </FadeIn>
              </div>

              <FadeIn>
                <div className="card-surface rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <Code2 className="h-5 w-5 text-emerald-400" />
                    <h2 className="text-xl font-semibold text-[#F5F5F5]">
                      My Contribution
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {project.contribution}
                  </p>
                </div>
              </FadeIn>

              <FadeIn>
                <div className="card-surface rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <Wrench className="h-5 w-5 text-emerald-400" />
                    <h2 className="text-xl font-semibold text-[#F5F5F5]">
                      Technical Implementation
                    </h2>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {project.technicalImplementation.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D4D4D8]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn>
                <div className="card-surface rounded-2xl p-6 sm:p-8">
                  <h2 className="text-xl font-semibold text-[#F5F5F5]">
                    Challenges &amp; Solutions
                  </h2>
                  <StaggerGrid className="mt-5 space-y-4">
                    {project.challenges.map((item) => (
                      <StaggerItem key={item.challenge}>
                        <div className="rounded-xl border border-white/[0.06] bg-[#101114]/80 p-5">
                          <h3 className="text-sm font-semibold text-[#F5F5F5]">
                            Challenge: {item.challenge}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                            <span className="font-medium text-emerald-400">
                              Resolution:{" "}
                            </span>
                            {item.resolution}
                          </p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGrid>
                </div>
              </FadeIn>
            </div>

            {/* Sidebar: Features & Stack */}
            <aside className="space-y-6 lg:col-span-4">
              <FadeIn>
                <div className="card-surface rounded-2xl p-6">
                  <h2 className="text-base font-semibold text-[#F5F5F5]">
                    Key Features
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.08}>
                <div className="card-surface rounded-2xl p-6">
                  <h2 className="text-base font-semibold text-[#F5F5F5]">
                    Technologies Used
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-[#101114] px-3 py-1.5 text-xs font-medium text-[#E4E4E7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>

              {nextProject && (
                <FadeIn delay={0.12}>
                  <Link
                    href={`/projects/${nextProject.slug}`}
                    className="card-surface card-surface-hover group block rounded-2xl p-6"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      Next Case Study
                    </span>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#F5F5F5] group-hover:text-emerald-400">
                        {nextProject.title}
                      </h3>
                      <ArrowRight className="h-4 w-4 shrink-0 text-emerald-400 transition-transform group-hover:translate-x-1" />
                    </div>
                    <p className="mt-1.5 text-xs text-[#A1A1AA]">
                      {nextProject.category}
                    </p>
                  </Link>
                </FadeIn>
              )}
            </aside>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

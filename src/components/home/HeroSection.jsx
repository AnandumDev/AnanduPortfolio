import Link from "next/link";
import { ArrowRight, Briefcase, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { AmbientGlow, HeroReveal } from "@/components/ui/MotionPrimitives";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function HeroSection({ hasProfilePhoto = false, hasResume = false }) {
  return (
    <section className="hero-ambient-glow relative overflow-hidden border-b border-white/[0.06]">
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />

      {/* Animated ambient emerald glow */}
      <AmbientGlow className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <HeroReveal delay={0} y={14}>
              {profile.availability.isAvailable && (
                <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{profile.availability.label}</span>
                </div>
              )}

              <p className="text-sm font-medium tracking-wide text-emerald-400 sm:text-base">
                {profile.heroGreeting}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.07} y={20}>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
                {profile.heroHeading}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {profile.heroIntro}
              </p>
            </HeroReveal>

            <HeroReveal delay={0.14} y={18}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#D4D4D8]">
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-emerald-400" />
                  <span>
                    {profile.experienceBadge} ·{" "}
                    <strong className="font-semibold text-[#F5F5F5]">
                      {profile.currentCompany}
                    </strong>
                  </span>
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {profile.heroHighlights.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/[0.08] bg-[#191B20]/90 px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-[#F5F5F5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </HeroReveal>

            <HeroReveal delay={0.22} y={16}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#101114] shadow-[0_10px_30px_-10px_rgba(34,197,94,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-400"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#191B20] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/45 hover:text-emerald-400"
                >
                  <span>View Projects</span>
                </Link>

                <ResumeButton hasResume={hasResume} />
              </div>

              <div className="mt-8 flex items-center gap-5 text-xs text-[#A1A1AA]">
                <span className="text-[#71717A]">Connect:</span>
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-400"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-400"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </a>
              </div>
            </HeroReveal>
          </div>

          {/* Right Column: Seamless Blended Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <HeroReveal delay={0.14} y={16} scale={0.97} className="w-full max-w-[360px]">
              <ProfilePhoto hasProfilePhoto={hasProfilePhoto} variant="hero" />
            </HeroReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ContactCTA } from "@/components/home/ContactCTA";

export function ServicesGrid() {
  return (
    <>
      <section className="hero-ambient-glow border-b border-white/[0.06] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Freelance Services
            </div>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
              Web Engineering Services Tailored to Real Business Goals
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              From business websites and admin dashboards to multi-tenant SaaS
              applications and REST APIs — built with clean code, responsive UI,
              and reliable backend architecture.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <article className="card-surface card-surface-hover flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                        <DynamicIcon name={service.icon} className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-white/[0.08] bg-[#101114] px-3 py-1 text-[11px] text-[#A1A1AA]">
                        {service.idealFor}
                      </span>
                    </div>

                    <h2 className="mt-5 text-xl font-semibold tracking-tight text-[#F5F5F5]">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4D8] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-white/[0.06] pt-5">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-400 transition-all hover:bg-emerald-500 hover:text-[#101114]"
                    >
                      <span>Start Enquiry</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

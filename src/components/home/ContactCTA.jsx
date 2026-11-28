import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { buildWhatsAppUrl } from "@/lib/utils";
import { AmbientGlow, FadeIn } from "@/components/ui/MotionPrimitives";

export function ContactCTA() {
  const whatsappUrl = buildWhatsAppUrl(
    profile.contact.whatsappNumber,
    profile.contact.whatsappMessage
  );

  return (
    <section className="border-t border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-[#191B20] via-[#14181A] to-[#101114] p-8 sm:p-12 lg:p-14">
            <AmbientGlow className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  {profile.availability.shortLabel}
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl lg:text-4xl">
                  Let&apos;s Build Something Great Together.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  Looking for a full-stack developer to build a SaaS platform,
                  custom CRM, admin dashboard, or business website? Share your
                  requirements and let&apos;s plan the build.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-[#101114] shadow-[0_10px_30px_-10px_rgba(34,197,94,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-400"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101114]/80 px-5 py-3.5 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/45 hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4 text-emerald-400" />
                  <span>Email</span>
                </a>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101114]/80 px-5 py-3.5 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/45 hover:text-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

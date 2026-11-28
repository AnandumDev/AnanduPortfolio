import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { buildWhatsAppUrl } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    profile.contact.whatsappNumber,
    profile.contact.whatsappMessage
  );

  return (
    <footer className="border-t border-white/[0.07] bg-[#0C0D10]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-[#F5F5F5]"
            >
              {profile.brand.replace(".", "")}
              <span className="text-emerald-500">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
              {profile.title} building modern, scalable web applications, admin
              dashboards, and SaaS platforms with React, Next.js, Node.js, and
              MongoDB.
            </p>
            {profile.availability.isAvailable && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {profile.availability.shortLabel}
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm md:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#A1A1AA] transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
              Connect
            </h3>
            <p className="mt-4 text-sm text-[#A1A1AA]">
              Open to freelance projects, full-stack web builds, and technical
              collaborations.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#191B20] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#191B20] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#191B20] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
              >
                <Mail className="h-4 w-4" />
              </a>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message on WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#191B20] text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {profile.fullName}. All rights reserved.
          </p>
          <p>Built with Next.js, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Menu } from "lucide-react";
import { profile } from "@/data/profile";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import { MobileMenu } from "./MobileMenu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#101114]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-[#F5F5F5] transition-opacity hover:opacity-90 sm:text-xl"
          >
            {profile.brand.replace(".", "")}
            <span className="text-emerald-500">.</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-emerald-400"
                      : "text-[#A1A1AA] hover:text-[#F5F5F5]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive &&
                    (prefersReducedMotion ? (
                      <span className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-emerald-400" />
                    ) : (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-emerald-400"
                      />
                    ))}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-lg border border-emerald-500/45 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500 hover:text-[#101114] md:inline-flex"
            >
              Let&apos;s Talk
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-[#F5F5F5] transition-colors hover:border-emerald-500/40 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ScrollProgressBar />
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
        pathname={pathname}
        brand={profile.brand}
      />
    </>
  );
}

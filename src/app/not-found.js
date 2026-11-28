import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-400">
        404 — Page Not Found
      </span>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
        The route you visited may have been moved or does not exist in this
        portfolio.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#101114] transition-colors hover:bg-emerald-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#191B20] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-emerald-500/45 hover:text-emerald-400"
        >
          <span>Browse Projects</span>
        </Link>
      </div>
    </section>
  );
}

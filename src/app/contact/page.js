import { Suspense } from "react";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { ContactFormSection } from "@/components/contact/ContactFormSection";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Anandu for freelance web development, full-stack MERN projects, SaaS applications, or custom admin dashboards.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-ambient-glow border-b border-white/[0.06] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Contact &amp; Freelance Enquiries
            </div>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something Great Together.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Have a project idea, need a full-stack developer for your product,
              or want to modernize an existing web application? Reach out using
              the form or direct channels below.
            </p>
          </FadeIn>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-16 text-sm text-[#A1A1AA] sm:px-6 lg:px-8">
            Loading enquiry form...
          </div>
        }
      >
        <ContactFormSection />
      </Suspense>
    </>
  );
}

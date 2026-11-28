import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import {
  FadeIn,
  HoverCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

export function ServicesPreview() {
  const previewServices = services.slice(0, 4);

  return (
    <section className="border-t border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Services"
            title="Engineering Services for Growing Teams"
            description="From custom business websites and admin dashboards to full-stack SaaS platforms and ongoing product maintenance."
            actionLabel="Explore all services"
            actionHref="/services"
          />
        </FadeIn>

        <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewServices.map((service) => (
            <StaggerItem key={service.id}>
              <HoverCard className="h-full">
                <div className="card-surface card-surface-hover group flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 transition-transform duration-200 group-hover:scale-105">
                      <DynamicIcon name={service.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-[#F5F5F5]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                  >
                    <span>Discuss this service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

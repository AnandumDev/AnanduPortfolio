import { skillCategories } from "@/data/skills";
import {
  FadeIn,
  HoverCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DynamicIcon } from "@/components/ui/DynamicIcon";

export function SkillsPreview() {
  return (
    <section className="border-t border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Capabilities"
            title="Core Technologies & Engineering Stack"
            description="Focused on modern JavaScript, TypeScript, and the MERN ecosystem to deliver maintainable, production-ready applications."
            actionLabel="Explore full stack & approach"
            actionHref="/about"
          />
        </FadeIn>

        <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2">
          {skillCategories.map((category) => (
            <StaggerItem key={category.id}>
              <HoverCard className="h-full">
                <div className="card-surface card-surface-hover group h-full rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 transition-transform duration-200 group-hover:scale-105">
                      <DynamicIcon name={category.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F5F5F5]">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-[#101114]/90 px-3 py-1.5 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-emerald-500/35 hover:text-emerald-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

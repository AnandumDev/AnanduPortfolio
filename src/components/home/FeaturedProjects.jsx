import { getFeaturedProjects } from "@/data/projects";
import {
  FadeIn,
  HoverCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();

  return (
    <section className="border-t border-white/[0.06] bg-[#121317] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Selected Work"
            title="Production SaaS Platforms & Systems"
            description="Full-stack enterprise platforms built across hospitality operations, workforce management, and CRM sales automation."
            actionLabel="All projects & case studies"
            actionHref="/projects"
          />
        </FadeIn>

        <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <StaggerItem key={project.slug}>
              <HoverCard className="h-full">
                <ProjectCard project={project} />
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

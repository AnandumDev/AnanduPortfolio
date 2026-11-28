import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export function ProjectCard({ project }) {
  return (
    <article className="card-surface card-surface-hover group flex h-full flex-col overflow-hidden rounded-2xl">
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#101114]"
      >
        <Image
          src={project.thumbnail}
          alt={`${project.title} illustrative interface preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191B20]/70 via-transparent to-transparent"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-[#101114]/85 px-3 py-1 text-[11px] font-medium text-emerald-400 backdrop-blur-md">
          {project.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <Link href={`/projects/${project.slug}`} className="group/title block">
            <h3 className="text-lg font-semibold tracking-tight text-[#F5F5F5] transition-colors group-hover/title:text-emerald-400 sm:text-xl">
              {project.title}
            </h3>
          </Link>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            {project.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-[#101114]/80 px-2.5 py-1 text-xs font-medium text-[#D4D4D8]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                +{project.technologies.length - 5} more
              </span>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F5F5] transition-colors hover:text-emerald-400"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 text-emerald-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {project.links?.liveUrl && (
            <a
              href={project.links.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-emerald-400"
            >
              <span>Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

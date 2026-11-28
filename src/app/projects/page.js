import { ProjectsGallery } from "@/components/projects/ProjectsGallery";

export const metadata = {
  title: "Projects",
  description:
    "Explore full-stack SaaS platforms and case studies by Anandu, including Hotel Management SaaS, HRM & Workforce Management SaaS, and CRM SaaS.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsGallery />;
}

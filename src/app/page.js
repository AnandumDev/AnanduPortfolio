import { getPortfolioAssetStatus } from "@/lib/assets";
import { HeroSection } from "@/components/home/HeroSection";
import { TechStackStrip } from "@/components/home/TechStackStrip";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsPreview } from "@/components/home/SkillsPreview";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata = {
  title: "Home | ANANDU. — Full Stack Web Developer",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const { hasProfilePhoto, hasResume } = getPortfolioAssetStatus();

  return (
    <>
      <HeroSection hasProfilePhoto={hasProfilePhoto} hasResume={hasResume} />
      <TechStackStrip />
      <AboutPreview />
      <FeaturedProjects />
      <SkillsPreview />
      <ExperiencePreview />
      <ServicesPreview />
      <ContactCTA />
    </>
  );
}

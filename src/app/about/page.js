import { getPortfolioAssetStatus } from "@/lib/assets";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata = {
  title: "About",
  description:
    "Learn about Anandu's developer journey, problem-solving approach, and full-stack experience across React, Next.js, Node.js, Express.js, and MongoDB.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { hasProfilePhoto, hasResume } = getPortfolioAssetStatus();

  return (
    <AboutPageContent
      hasProfilePhoto={hasProfilePhoto}
      hasResume={hasResume}
    />
  );
}

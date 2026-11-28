import { getPortfolioAssetStatus } from "@/lib/assets";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export const metadata = {
  title: "Experience",
  description:
    "Professional experience of Anandu as a Full Stack Web Developer at Seclob Technologies working on React, Next.js, Node.js, Express.js, and MongoDB applications.",
  alternates: {
    canonical: "/experience",
  },
};

export default function ExperiencePage() {
  const { hasResume } = getPortfolioAssetStatus();
  return <ExperienceTimeline hasResume={hasResume} />;
}

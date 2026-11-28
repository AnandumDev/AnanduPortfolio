import { ServicesGrid } from "@/components/services/ServicesGrid";

export const metadata = {
  title: "Services",
  description:
    "Freelance web development services by Anandu: business websites, full-stack MERN applications, admin dashboards, REST APIs, SaaS apps, and maintenance.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesGrid />;
}

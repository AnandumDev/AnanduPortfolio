/**
 * ============================================================================
 * EDITABLE PROFILE & CONTACT DATA
 * ============================================================================
 * Update the fields below with your exact personal details, links, and status.
 * Every page in the portfolio reads directly from this single source of truth.
 */

export const profile = {
  // Brand & Identity
  brand: "ANANDU.",
  name: "Anandu",
  fullName: "Anandu M",
  title: "Full Stack Web Developer",
  experienceBadge: "1–2 Years of Professional Experience",
  currentCompany: "Seclob Technologies",
  location: "Mukkam, Kozhikode, Kerala, India",

  // Hero Copy
  heroGreeting: "Hello, I'm Anandu M",
  heroHeading: "Building Digital Experiences That Make an Impact.",
  heroIntro:
    "Full Stack Web Developer engineering modern, scalable SaaS platforms, business dashboards, and high-performance web applications.",
  heroHighlights: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
  ],

  // Freelance Availability Banner (set isAvailable: false to switch indicator)
  availability: {
    isAvailable: true,
    label: "Available for Freelance & Full-Stack Projects",
    shortLabel: "Available for New Projects",
    responseTime: "Typically responds within 24 hours",
  },

  // Media & Documents (place your real files at these exact paths inside /public)
  assets: {
    profileImage: "/images/profile/anandu.jpg",
    profileImageAlt: "Anandu — Full Stack Web Developer",
    resumePath: "/resume.pdf",
  },

  // Contact Information
  contact: {
    email: "appumankunnummal@gmail.com",
    whatsappNumber: "919562007654",
    whatsappDisplay: "+91 95620 07654",
    whatsappMessage:
      "Hi Anandu, I checked your portfolio and would like to discuss a project.",
  },

  // Social Links
  social: {
    github: "https://github.com/AnandumDev",
    linkedin: "https://www.linkedin.com/search/results/all/?keywords=Anandu%20M", // TODO: Replace with your exact https://www.linkedin.com/in/... URL
  },

  // About Page Story & Personal Philosophy
  about: {
    headline:
      "Engineering reliable full-stack applications from database architecture to user interface.",
    summary:
      "Full Stack Web Developer with 1–2 years of professional experience at Seclob Technologies, building production React and Next.js interfaces backed by Node.js, Express.js, and MongoDB systems.",
    journey: [
      {
        title: "Foundation in Modern JavaScript & Web Engineering",
        description:
          "Started by building solid fundamentals in HTML, CSS, JavaScript, and component-driven UI design, focusing on clean structure, responsiveness, and intuitive user flows.",
      },
      {
        title: "Full-Stack Production Work at Seclob Technologies",
        description:
          "Transitioned into building real-world business applications — developing admin dashboards, role-based access systems, REST APIs, and MongoDB-backed workflows.",
      },
      {
        title: "Scalable SaaS & Business Platforms",
        description:
          "Focused on multi-module systems such as CRM SaaS, hotel management SaaS, and enterprise HRM platforms where clarity, speed, and data integrity matter.",
      },
    ],
    approach: [
      {
        title: "Problem-First Architecture",
        description:
          "Before writing components or endpoints, I map out the user roles, data models, and edge cases so the application stays simple as requirements grow.",
      },
      {
        title: "Clean, Predictable Code",
        description:
          "I favor modular React components, readable JavaScript, clear API contracts, and consistent error handling over unnecessary complexity.",
      },
      {
        title: "End-to-End Ownership",
        description:
          "From responsive Tailwind interfaces to Express.js APIs, authentication, and MongoDB queries, I work comfortably across the full request lifecycle.",
      },
    ],
    interests: [
      "SaaS & Multi-Tenant Architecture",
      "Admin Dashboards & Data Workflows",
      "Next.js App Router & Performance",
      "REST API Design & Security",
      "Clean UI Systems with Tailwind CSS",
    ],
    education: [
      {
        degree: "Diploma — Mechanical Engineering",
        institution: "KMCT Polytechnic College",
        period: "2019–2022",
      },
      {
        degree: "Higher Secondary — Commerce",
        institution: "VHMHSS",
        period: "2017–2019",
      },
    ],
  },

  // SEO Metadata Defaults
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://anandu.dev",
    titleTemplate: "%s | ANANDU. — Full Stack Web Developer",
    defaultTitle: "ANANDU. — Full Stack Web Developer",
    description:
      "Portfolio of Anandu, a Full Stack Web Developer with 1–2 years of experience at Seclob Technologies specializing in React, Next.js, JavaScript, Node.js, Express.js, and MongoDB.",
    keywords: [
      "Anandu",
      "Full Stack Web Developer",
      "Next.js Developer",
      "React Developer",
      "MERN Stack Developer",
      "Seclob Technologies",
      "Freelance Web Developer",
    ],
  },
};

/**
 * ============================================================================
 * EDITABLE PROJECTS & CASE STUDIES DATA
 * ============================================================================
 * Add liveUrl, githubUrl, or replace placeholder screenshots once ready.
 * Note: No fake metrics, client logos, or invented URLs are included.
 */

export const projects = [
  {
    slug: "hotel-management-saas",
    title: "Hotel Management SaaS Platform",
    category: "Multi-Tenant SaaS Platform",
    tagline:
      "Centralized hospitality SaaS streamlining hotel operations, OTA reservations, room inventory, housekeeping, GST billing, and AI business insights.",
    shortDescription:
      "A comprehensive hotel management system designed to streamline hotel operations, reservations, room inventory, guest management, and financial activities through a centralized platform.",
    thumbnail: "/images/projects/hotel-saas-dashboard.svg",
    screenshots: [
      {
        src: "/images/projects/hotel-saas-dashboard.svg",
        caption: "Illustrative Room, Hall & Inventory Operations View",
      },
      {
        src: "/images/projects/hotel-saas-bookings.svg",
        caption: "Illustrative Direct & OTA Booking, Housekeeping & Billing View",
      },
    ],
    technologies: [
      "MERN Stack",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Channex API",
      "WhatsApp API",
      "AI Integration",
    ],
    features: [
      "Role-based authentication and access control",
      "Room, hall and inventory management",
      "Direct and OTA booking management with Channex integration",
      "Guest check-in, check-out and ID verification",
      "Room transfers, stay extensions and service billing",
      "Housekeeping, cleaning and room inspection workflows",
      "GST invoicing and WhatsApp bill sharing",
      "Expense, payroll and financial reporting",
      "AI-powered business insights with English and Malayalam support",
    ],
    overview:
      "A comprehensive hotel management system designed to streamline hotel operations, reservations, room inventory, guest management, and financial activities through a centralized platform. Built to unify front-desk workflows, housekeeping coordination, GST invoicing, and bilingual business reporting in one cohesive workspace.",
    problemStatement:
      "Hotels managing direct bookings alongside OTA channels, housekeeping teams, guest ID checks, GST billing, expenses, and payroll across disconnected tools face booking sync issues, slower check-ins, and fragmented financial visibility.",
    solution:
      "Engineered a centralized MERN stack SaaS platform with role-based access control, Channex API integration for direct and OTA bookings, structured check-in/housekeeping/room-transfer workflows, GST invoicing with WhatsApp bill sharing, and bilingual AI business insights in English and Malayalam.",
    contribution:
      "Full Stack Development, API Integration, Database Management, Authentication, and Business Workflow Implementation — building the React frontend modules, Express.js REST APIs, MongoDB data models, Channex/WhatsApp/AI integrations, and role-based permissions.",
    technicalImplementation: [
      "Role-based authentication and access control across reception, housekeeping, management, and admin workflows.",
      "RESTful APIs in Node.js and Express.js powering room, hall, and inventory management alongside check-in, check-out, room transfers, and stay extensions.",
      "Channex API integration synchronizing direct and OTA reservations with real-time room inventory.",
      "GST invoice generation paired with WhatsApp API integration for direct guest bill sharing, plus expense, payroll, and financial reporting modules.",
      "AI integration delivering operational and business insights with both English and Malayalam language support.",
    ],
    challenges: [
      {
        challenge:
          "Synchronizing direct front-desk bookings with OTA channel reservations and room status changes",
        resolution:
          "Integrated the Channex API with structured MongoDB booking and room inventory workflows so availability, transfers, and stay extensions stay consistent.",
      },
      {
        challenge:
          "Coordinating front-desk, housekeeping, billing, and management tasks across different staff roles",
        resolution:
          "Implemented role-based access control alongside dedicated workflows for guest ID verification, cleaning/room inspection, GST invoicing, and WhatsApp bill sharing.",
      },
    ],
    links: {
      liveUrl: "https://app.seclobrooms.com",
      githubUrl: "", // TODO: Add GitHub repository URL if public
    },
    featured: true,
    status: "SaaS Platform",
  },
  {
    slug: "hrm-workforce-management-saas",
    title: "HRM & Workforce Management SaaS",
    category: "Enterprise HRM SaaS",
    tagline:
      "Centralized enterprise HRM platform covering attendance, payroll, PF/ESI, AI-assisted tasks, GPS field sales, real-time chat, and payments.",
    shortDescription:
      "An enterprise HRM platform for managing employees, attendance, payroll, leave, projects, field sales and workforce operations through a centralized system.",
    thumbnail: "/images/projects/hrm-dashboard.svg",
    screenshots: [
      {
        src: "/images/projects/hrm-dashboard.svg",
        caption: "Illustrative Workforce, Attendance & Payroll Overview",
      },
      {
        src: "/images/projects/hrm-workforce.svg",
        caption: "Illustrative Field Sales GPS Tracking, Chat & Subscriptions View",
      },
    ],
    technologies: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "REST APIs",
      "Socket.IO",
      "Firebase",
      "MongoDB",
      "Razorpay",
      "PayPal",
    ],
    features: [
      "Employee and organization management",
      "Attendance, shifts, leave and WFH tracking",
      "Payroll, salary, PF and ESI management",
      "Task and project management with AI assistance",
      "Field sales, GPS tracking and visit management",
      "Real-time chat, notifications and support tickets",
      "Subscription, wallet and payment management",
    ],
    overview:
      "An enterprise HRM platform for managing employees, attendance, payroll, leave, projects, field sales, and workforce operations through a centralized system. Brings HR administration, real-time team communication, field tracking, and billing into one unified workspace.",
    problemStatement:
      "Organizations coordinating in-office, WFH, and field sales teams across separate attendance spreadsheets, payroll calculators, chat apps, and task trackers struggle with fragmented data and delayed operational visibility.",
    solution:
      "Built a centralized full-stack HRM SaaS platform using React and Redux Toolkit on the frontend with Node.js REST APIs, Socket.IO real-time messaging, Firebase notifications, MongoDB persistence, AI-assisted task workflows, and Razorpay/PayPal subscription & wallet integrations.",
    contribution:
      "Full Stack Development, API Integration, State Management, and Business Workflow Implementation — building Redux Toolkit state slices and React interfaces, integrating REST APIs and Socket.IO/Firebase real-time channels, and implementing payroll, leave, field visit, and payment workflows.",
    technicalImplementation: [
      "Centralized frontend state architecture with React and Redux Toolkit managing employee, attendance, task, and chat modules.",
      "Node.js REST APIs and MongoDB models supporting employee directories, shift schedules, leave/WFH approvals, and payroll/PF/ESI calculations.",
      "Socket.IO and Firebase integration for real-time team chat, instant notifications, and support ticket updates.",
      "Field sales visit tracking with GPS coordinates alongside AI-assisted task and project management workflows.",
      "Razorpay and PayPal payment integrations powering organization subscriptions and wallet transactions.",
    ],
    challenges: [
      {
        challenge:
          "Managing complex interconnected state across HR, payroll, task boards, and real-time chat modules",
        resolution:
          "Structured normalized Redux Toolkit slices paired with modular API integration layers so updates across attendance, tasks, and notifications stay predictable.",
      },
      {
        challenge:
          "Keeping real-time chat, notifications, and field visit updates responsive alongside heavy operational workflows",
        resolution:
          "Combined Socket.IO event streams and Firebase notifications with dedicated REST endpoints for structured CRUD and payroll operations.",
      },
    ],
    links: {
      liveUrl: "https://app.seclobconnect.com",
      githubUrl: "", // TODO: Add GitHub repository URL if public
    },
    featured: true,
    status: "Enterprise SaaS",
  },
  {
    slug: "crm-management-system",
    title: "CRM – Customer Relationship Management SaaS",
    category: "Sales & Operations SaaS",
    tagline:
      "Centralized CRM SaaS for multi-source lead generation, sales pipelines, proposals, WhatsApp/email/Socket.IO communication, AI search, and incentive analytics.",
    shortDescription:
      "A comprehensive CRM platform for managing leads, sales pipelines, customer interactions, team performance and business operations through a centralized system.",
    thumbnail: "/images/projects/crm-dashboard.svg",
    screenshots: [
      {
        src: "/images/projects/crm-dashboard.svg",
        caption: "Illustrative Sales Analytics, Targets & Pipeline Overview",
      },
      {
        src: "/images/projects/crm-leads.svg",
        caption: "Illustrative Lead Assignment, Follow-Ups & Team Chat Workspace",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "REST APIs",
      "Socket.IO",
      "Firebase",
      "MongoDB",
      "AI Integration",
    ],
    features: [
      "Lead generation through ads, scraping and Excel uploads",
      "Lead assignment, pipeline and follow-up management",
      "Proposal generation, invoicing and deal tracking",
      "WhatsApp, email and real-time team chat integration",
      "Employee roles and permission management",
      "AI-powered search and knowledge base",
      "Sales analytics, targets and incentive tracking",
      "Subscription, wallet and payment management",
    ],
    overview:
      "A comprehensive CRM platform for managing leads, sales pipelines, customer interactions, team performance, and business operations through a centralized system. Built to connect lead capture, multi-channel communication, proposal invoicing, and AI-assisted search in a single workspace.",
    problemStatement:
      "Sales and operations teams capturing leads from ads, Excel sheets, and web sources while handling follow-ups, proposals, WhatsApp messages, and incentive targets across separate tools lose context and deal momentum.",
    solution:
      "Built a full-stack CRM SaaS platform powered by Next.js, React, TypeScript, Tailwind CSS, and Material UI on the frontend, paired with REST APIs, Socket.IO real-time messaging, Firebase, MongoDB, and AI-powered search and knowledge base workflows.",
    contribution:
      "Full Stack Development, API Integration, Authentication, Permission Management, and Business Workflow Implementation — building role-scoped dashboards, lead assignment & follow-up pipelines, proposal/invoicing flows, real-time communication integrations, and subscription/wallet modules.",
    technicalImplementation: [
      "Next.js, React, and TypeScript frontend combining Tailwind CSS and Material UI components for dense pipeline tables, forms, and analytics views.",
      "Authentication and granular employee role & permission management controlling access across leads, proposals, billing, and targets.",
      "REST APIs and MongoDB workflows handling ad/scraping/Excel lead ingestion, assignment rules, follow-ups, proposals, invoicing, and incentive calculations.",
      "Socket.IO and Firebase integration enabling real-time team chat alongside WhatsApp and email communication channels.",
      "AI integration powering semantic search and an internal knowledge base, plus subscription, wallet, and payment management.",
    ],
    challenges: [
      {
        challenge:
          "Handling bulk lead imports (ads, scraping, Excel uploads) alongside strict role-based lead ownership",
        resolution:
          "Structured validated ingestion pipelines and permission-checked assignment rules so imported leads route cleanly without exposing restricted records.",
      },
      {
        challenge:
          "Unifying real-time team chat, WhatsApp/email outreach, and deal tracking in one responsive UI",
        resolution:
          "Combined Socket.IO event updates and Firebase services with clean Next.js dashboard modules so deal status changes and team messages stay synchronized.",
      },
    ],
    links: {
      liveUrl: "https://crm.seclob.com",
      githubUrl: "", // TODO: Add GitHub repository URL if public
    },
    featured: true,
    status: "Enterprise SaaS",
  },
];

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

import { getDuration } from "@/lib/experience";

export interface Experience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  duration: string;
  /** Optional one-line intro shown above the bullets. */
  description?: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    company: "Self-Employed",
    position: "Freelance Software Engineer",
    location: "Remote",
    startDate: "September 2026",
    endDate: "Present",
    /** Computed live from the start date so it never goes stale. */
    get duration() {
      return getDuration(this.startDate, this.endDate);
    },
    description: "Designing, building and shipping complete products for my own clients, from desktop systems to multi-tenant SaaS and real-time web platforms",
    achievements: [
      "Built TitanFit, a .NET 10 gym management system: ASP.NET Core API as a Windows service on PostgreSQL, with WPF apps for reception, cafeteria and administration.",
      "Made TitanFit stations offline-first on encrypted SQLite with change-feed sync, and added QR/barcode camera check-in, dual USD/SYP pricing at a daily rate, and HR, attendance and payroll.",
      "Shipped TitanFit as Windows installers through a GitHub Actions pipeline running 900+ automated tests.",
      "Built a multi-tenant platform for online stores where each store gets its own Telegram bot, with staff review in Telegram groups, an admin console and a Telegram mini app (NestJS, Prisma, PostgreSQL, Redis + BullMQ, grammY, React, Docker).",
      "Delivered client platforms: a Saudi stays and experiences booking platform (Next.js monorepo + NestJS), a Syrian real-estate marketplace (Next.js website + React admin), and live camel and horse auctions with real-time bidding (NestJS, Socket.IO, Redis).",
      "Own the full delivery loop: requirements, architecture, CI/CD, Playwright end-to-end tests, deployment and production support.",
    ],
  },
  {
    company: "L-One Systems GmbH",
    position: "Senior Full Stack JavaScript Developer",
    location: "Germany (Remote)",
    startDate: "April 2026",
    endDate: "Present",
    /** Computed live from the start date so it never goes stale. */
    get duration() {
      return getDuration(this.startDate, this.endDate);
    },
    achievements: [
      "Architect and deliver production-grade multi-tenant SaaS applications: React frontends and NestJS backends with PostgreSQL, Prisma ORM and Redis caching for real-time performance.",
      "Design tenant-isolated data models and row-level security, keeping data separate for thousands of users.",
      "Perform business analysis with clients and stakeholders: gather requirements, map business processes and workflows, and turn them into user stories, acceptance criteria and technical specifications.",
      "Handle systems maintenance for live production applications: monitor and troubleshoot incidents, trace root causes, fix defects, refactor and modernize legacy modules, and apply dependency and security updates.",
      "Automate the development lifecycle with AI agents connected to GitHub and Notion for pull-request reviews, changelog generation, task management and documentation.",
      "Champion modular, testable code across the monorepo with a focus on reliability, security and performance, taking features from idea to production faster.",
    ],
  },
  {
    company: "LARSA Technologies",
    position: "Senior Software Engineer",
    location: "Dubai, UAE (Remote)",
    startDate: "April 2024",
    endDate: "April 2026",
    duration: "2 years",
    achievements: [
      "Delivered full-stack enterprise applications with a focus on backend architecture in Node.js and Go.",
      "Architected scalable multi-tenant microservices for competition management, awards and blockchain platforms, with isolated data, configuration and customization per tenant.",
      "Built RESTful APIs and backend services for a blockchain education platform serving thousands of users.",
      "Engineered backend infrastructure for tourism and ride-hailing platforms with real-time processing.",
      "Developed admin dashboards and frontend interfaces with React and Next.js.",
      "Optimized database performance and implemented Redis caching strategies for high-traffic applications.",
    ],
  },
  {
    company: "Ramaaz Tech",
    position: "Senior Full Stack Engineer & Team Lead",
    location: "Istanbul, Turkey (Remote)",
    startDate: "March 2021",
    endDate: "April 2024",
    duration: "3 years 2 months",
    achievements: [
      "Led a development team of 5+ engineers, running code reviews and sprint planning.",
      "Improved system performance by 40% through optimization and performance-critical services written in Go.",
      "Architected full-stack applications with Node.js, Go (Golang), React and Next.js, including Go backend services for high-performance, concurrent processing.",
      "Architected an event-driven e-commerce platform on microservices with RabbitMQ, MongoDB and Oracle.",
      "Built the W2 blockchain education platform with Node.js and Go, featuring interactive learning modules and real-time blockchain data integration.",
      "Developed blockchain solutions with Solidity smart contracts.",
      "Managed AWS deployments and CI/CD pipelines.",
    ],
  },
  {
    company: "Abraa.com",
    position: "Full Stack Engineer",
    location: "Remote",
    startDate: "August 2018",
    endDate: "March 2021",
    duration: "2 years 8 months",
    achievements: [
      "Built full-stack features for Abraa.com, a MENA e-commerce marketplace, from concept to deployment with React, Node.js, Express.js and MongoDB.",
      "Worked on the product catalog, RFQ (request for quotation) system and multi-language support; integrated third-party APIs and payment gateways.",
      "Designed database schemas and optimized queries.",
    ],
  },
];


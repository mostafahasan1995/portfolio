export interface Project {
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  /** Optional real screenshot. Drop a file in /public/projects and set e.g. "/projects/abraa.webp" to override the generated cover (it falls back to the cover if the file is missing). */
  image?: string;
  category?:
    | "desktop"
    | "saas"
    | "booking"
    | "realestate"
    | "auction"
    | "storage"
    | "web"
    | "enterprise"
    | "ecommerce"
    | "blockchain"
    | "microservices"
    | "backend"
    | "travel"
    | "geo"
    | "erp";
  accent?:
    | "cyan"
    | "violet"
    | "amber"
    | "indigo"
    | "emerald"
    | "blue"
    | "sky"
    | "rose"
    | "teal"
    | "orange";
}

export const projects: Project[] = [
  {
    name: "TitanFit - Gym Management System",
    description:
      "Complete gym management suite built on .NET 10: an ASP.NET Core API running as a Windows service over PostgreSQL, with WPF desktop apps for reception, cafeteria and administration. Stations are offline-first on encrypted SQLite and sync through a change feed, with QR/barcode camera check-in, dual USD/SYP pricing at a daily exchange rate, and HR, attendance and payroll. Shipped as Windows installers from a GitHub Actions pipeline running 900+ automated tests.",
    technologies: [".NET 10", "ASP.NET Core", "WPF", "PostgreSQL", "SQLite", "EF Core", "GitHub Actions"],
    category: "desktop",
    accent: "teal",
    image: "/projects/titanfit.webp",
  },
  {
    name: "With U - Stays & Experiences Booking",
    description:
      "Saudi booking platform for holiday stays and travel experiences. Built the new Next.js monorepo: a bilingual (Arabic RTL / English) public site with stay search, map view and listings, plus a business suite for hosts covering properties and units, bookings, contracts, pricing and HR. Runs on a NestJS + Prisma + PostgreSQL API, with Playwright end-to-end tests in CI.",
    technologies: ["Next.js", "TypeScript", "Turborepo", "NestJS", "Prisma", "PostgreSQL", "Playwright"],
    category: "booking",
    accent: "violet",
    image: "/projects/withu.webp",
  },
  {
    name: "Multi-Tenant Store Platform & Telegram Bots",
    description:
      "Multi-tenant platform for online stores where every store gets its own Telegram bot. Store staff review requests in dedicated Telegram groups, owners run the business from an admin console, and customers use a Telegram mini app. Backed by NestJS, Prisma and PostgreSQL with strict tenant isolation, a React console and Docker-based deployment.",
    technologies: [
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis + BullMQ",
      "grammY (Telegram bots)",
      "React 19 + TanStack",
      "Telegram Mini App (TanStack Start)",
      "Docker + Caddy",
    ],
    category: "saas",
    accent: "blue",
    image: "/projects/store-platform.webp",
  },
  {
    name: "Sham Key - Real Estate Marketplace",
    description:
      "Arabic-first real-estate marketplace for Syria: properties for sale and rent, real-estate offices, property requests and passwordless sign-in. Built the Next.js 16 website and the React + Vite admin dashboard on a shared design system with full Arabic/English (RTL/LTR) support, TanStack Query, Leaflet maps, Vitest and Playwright tests, Docker images and GitLab CI deployments.",
    technologies: ["Next.js", "React", "Vite", "TypeScript", "Tailwind CSS", "TanStack Query", "Playwright"],
    link: "https://shamkey.sy/",
    category: "realestate",
    accent: "rose",
    image: "/projects/shamkey.webp",
  },
  {
    name: "Qawafel - Live Camel Auctions",
    description:
      "Saudi auction platform for camels with live digital bidding: individual and group auctions, buy-and-sell listings, and services such as veterinary checks and transport. Worked across the Next.js website, the React admin dashboard and the NestJS real-time backend, where bids are accepted atomically in Redis Lua scripts and pushed to bidders over Socket.IO.",
    technologies: ["Next.js", "React", "NestJS", "Socket.IO", "Redis", "Prisma"],
    link: "https://qawafels.com/",
    category: "auction",
    accent: "orange",
    image: "/projects/qawafel.webp",
  },
  {
    name: "Abu Obaid - Real-Time Horse Auctions",
    description:
      "Saudi platform for horse auctions and listings: live and annual group auctions with countdowns and published results, a horse marketplace, and services such as veterinary checks and transport. Delivered features and fixes on the Next.js + HeroUI website and the React admin dashboard, on top of a real-time bidding service built with NestJS, Socket.IO and Redis.",
    technologies: ["Next.js", "HeroUI", "React", "NestJS", "Socket.IO", "Redis"],
    link: "https://abuaobaied.com/",
    category: "auction",
    accent: "emerald",
    image: "/projects/abu-obaid.webp",
  },
  {
    name: "Neargami Platform",
    description: "Interactive, responsive web platform built with React, Next.js, TypeScript and Tailwind CSS, deployed to production with optimized performance.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://www.neargami.com/",
    category: "web",
    accent: "cyan",
  },
  {
    name: "Imkan - Enterprise Tourism & Business Platform",
    description: "Backend engineer on an enterprise microservices platform built with Node.js and MongoDB: tourism booking, email service, CRM, HR management, marketing automation, file service and RBAC user management.",
    technologies: ["Node.js", "MongoDB", "Microservices", "RBAC"],
    category: "enterprise",
    accent: "violet",
  },
  {
    name: "Abraa.com - E-commerce Marketplace",
    description: "Full-stack e-commerce marketplace platform serving the MENA region. Features product catalog, secure payment integration, RFQ system, and multi-language support. Comprehensive backend services with admin dashboard for inventory and order management. Built with React, Node.js, Express.js, and MongoDB from concept to production deployment.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Payment Integration"],
    link: "https://www.abraa.com/",
    category: "ecommerce",
    accent: "amber",
  },
  {
    name: "W2 Blockchain Educational Platform",
    description: "Backend infrastructure for blockchain learning platform using Node.js and Go, featuring interactive modules and real-time blockchain data integration.",
    technologies: ["Node.js", "Go", "PostgreSQL", "Web3.js"],
    category: "blockchain",
    accent: "indigo",
  },
  {
    name: "HA Government Portal & Competition Management System",
    description: "Backend engineer on a government competition and awards system built on a scalable Node.js and Go microservices architecture, with real-time scoring, automated award distribution and enterprise-grade security.",
    technologies: ["Node.js", "Go", "Microservices", "Redis", "PostgreSQL"],
    link: "https://www.ha.ae/en",
    category: "microservices",
    accent: "emerald",
  },
  {
    name: "E-commerce Backend Platform",
    description: "High-performance backend services with NestJS and PostgreSQL, handling payment processing, inventory management, and order fulfillment.",
    technologies: ["NestJS", "PostgreSQL", "Redis", "AWS"],
    category: "backend",
    accent: "blue",
  },
  {
    name: "Tourism Service Platform",
    description: "Comprehensive tourism booking system with backend services for reservations, payment processing, and tour management using Node.js and MongoDB.",
    technologies: ["Node.js", "MongoDB", "Express.js", "RESTful APIs"],
    category: "travel",
    accent: "sky",
  },
  {
    name: "Ride-Hailing Service (Drive Service)",
    description: "Real-time ride-matching platform with geolocation services, driver tracking, and payment integration built with Node.js and PostgreSQL.",
    technologies: ["Node.js", "PostgreSQL", "WebSockets", "Geolocation"],
    category: "geo",
    accent: "rose",
  },
  {
    name: "Drive - Cloud Storage & File Management System",
    description: "Google Drive-style cloud storage built with Go (Golang): hierarchical folders, file upload and download, advanced search, sharing and permissions.",
    technologies: ["Go (Golang)", "File Storage", "Search", "Permissions"],
    category: "storage",
    accent: "teal",
  },
  {
    name: "Enterprise ERP System",
    description: "NestJS microservices ERP with email management, CRM, authentication, file management and configuration.",
    technologies: [
      "NestJS",
      "Microservices",
      "PostgreSQL",
      "Email Service",
      "CRM",
      "File Management",
    ],
    category: "erp",
    accent: "violet",
  },
];

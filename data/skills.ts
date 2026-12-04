export interface SkillCategory {
  name: string;
  skills: string[];
}

/** Mirrors the SKILLS section of the official CV (public/Mostafa_Ali_Hasan_Resume_2026.pdf). */
export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "Go (Golang)", "Java", "SQL"],
  },
  {
    name: "Backend & APIs",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Spring Boot",
      "Prisma ORM",
      "RESTful APIs",
      "GraphQL",
      "WebSockets",
      "RabbitMQ",
      "Swagger/OpenAPI",
      "Postman",
    ],
  },
  {
    name: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Oracle", "Redis", "Elasticsearch"],
  },
  {
    name: "Cloud & DevOps",
    skills: [
      "AWS (EC2, S3, Lambda)",
      "Docker",
      "Kubernetes",
      "CI/CD (GitHub Actions, GitLab CI)",
      "Git",
      "Linux",
      "System Administration",
      "Networking Fundamentals",
      "Vercel",
      "Cloudflare",
    ],
  },
  {
    name: "Architecture & Quality",
    skills: [
      "System Design",
      "Microservices",
      "Event-Driven Architecture",
      "Multi-Tenant SaaS",
      "Row-Level Security",
      "Caching",
      "Performance Optimization",
      "Unit & Integration Testing",
    ],
  },
  {
    name: "Business Analysis",
    skills: [
      "Requirements Gathering & Elicitation",
      "Stakeholder Workshops",
      "Business Process Mapping",
      "User Stories & Acceptance Criteria",
      "Functional Specifications",
      "Gap Analysis",
      "UAT Support",
    ],
  },
  {
    name: "Systems Maintenance",
    skills: [
      "Production Support",
      "Troubleshooting & Root Cause Analysis",
      "Bug Fixing",
      "Refactoring",
      "Legacy System Modernization",
      "Dependency & Security Updates",
      "Monitoring",
    ],
  },
  {
    name: "Blockchain & AI",
    skills: [
      "Solidity",
      "Smart Contracts",
      "Web3.js",
      "Hardhat",
      "AI Agents for Workflow Automation (GitHub, Notion)",
    ],
  },
  {
    name: "Leadership & Tools",
    skills: [
      "Team Leadership",
      "Agile/Scrum",
      "Sprint Planning",
      "Code Reviews",
      "Project Management",
      "Client Communication",
      "Jira",
      "Trello",
      "Google Analytics",
      "SEO & Digital Marketing",
      "MS Office",
      "Google Workspace",
    ],
  },
];

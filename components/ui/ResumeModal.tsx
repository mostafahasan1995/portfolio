"use client";

import { X, Download, Printer } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { getYearsOfExperience } from "@/lib/experience";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Official CV, served from /public.
const RESUME_PDF = "/Mostafa_Ali_Hasan_Resume_2026.pdf";

const FOCUSABLE =
  'a[href], button:not([disabled]), iframe, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();

  // Portals need document.body, which only exists after mount.
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Escape to close, Tab focus trap, initial focus and focus restore.
  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const focusables = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialogRef.current?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !dialogRef.current?.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    // Focus can still leave via the iframe; pull it back into the dialog.
    const handleFocusIn = (e: FocusEvent) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        focusables()[0]?.focus();
      }
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("focusin", handleFocusIn);
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  // Escape inside the (same-origin) preview iframe should close the modal too.
  const handleFrameLoad = (e: React.SyntheticEvent<HTMLIFrameElement>) => {
    e.currentTarget.contentWindow?.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") onCloseRef.current();
    });
  };

  const generateResumeHTML = () => {
    const years = getYearsOfExperience();
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mostafa Ali Hasan - CV</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #eef1f5;
            padding: 24px 16px;
            color: #222;
            overflow-wrap: break-word;
            word-wrap: break-word;
        }
        .btn-bar {
            max-width: 800px;
            margin: 0 auto 18px;
            text-align: center;
        }
        .btn-bar button {
            background: #1a1a1a;
            color: #fff;
            border: none;
            padding: 11px 28px;
            font-size: 14px;
            border-radius: 6px;
            cursor: pointer;
            transition: background 0.2s;
        }
        .btn-bar button:hover { background: #333; }
        #cv {
            width: 100%;
            max-width: 800px;
            margin: 0 auto;
            background: #fff;
            padding: 40px 44px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.12);
            border-radius: 8px;
            font-size: 13px;
            color: #222;
            line-height: 1.55;
            overflow-wrap: break-word;
        }
        h1 { font-size: 28px; color: #1f3864; margin-bottom: 3px; }
        .subtitle { font-size: 15px; color: #555; margin-bottom: 10px; }
        .contact-info { font-size: 13px; color: #444; line-height: 1.7; margin-bottom: 4px; overflow-wrap: anywhere; }
        .contact-info a { color: #1f4e9c; text-decoration: underline; overflow-wrap: anywhere; }
        hr { border: none; border-top: 1.5px solid #ccc; margin: 12px 0; }
        h2 {
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #1f3864;
            border-bottom: 1px solid #c9d3e3;
            padding-bottom: 3px;
            margin-top: 18px;
            margin-bottom: 10px;
        }
        h3 { font-size: 13.5px; color: #1a1a1a; font-weight: bold; }
        .row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; column-gap: 12px; margin-top: 12px; }
        .row .project-title { margin-top: 0; }
        .company { font-size: 13px; color: #666; margin-bottom: 4px; }
        .company strong { color: #1f4e9c; }
        .date { font-size: 12px; color: #666; white-space: nowrap; }
        .role { font-weight: normal; color: #666; }
        .link { font-size: 12px; color: #1f4e9c; white-space: nowrap; }
        ul { margin-left: 18px; margin-bottom: 10px; }
        li { margin-bottom: 4px; font-size: 12.5px; line-height: 1.45; }
        p { margin-bottom: 8px; font-size: 12.5px; line-height: 1.45; }
        .skills-line { margin-bottom: 5px; font-size: 12.5px; }
        .skills-line strong { color: #1a1a1a; }
        .project-title { font-weight: bold; font-size: 13px; margin-top: 9px; color: #1a1a1a; }
        @media (max-width: 640px) {
            body { padding: 12px 8px; }
            #cv { padding: 24px 22px; }
            h1 { font-size: 23px; }
            .subtitle { font-size: 14px; }
        }
        @media (max-width: 400px) {
            body { padding: 8px 6px; }
            #cv { padding: 20px 16px; border-radius: 6px; }
            h1 { font-size: 21px; }
            h2 { font-size: 13px; }
            li, p, .skills-line { font-size: 12px; }
        }
        @media print {
            body { background: white; padding: 0; }
            .btn-bar { display: none; }
            #cv { box-shadow: none; border-radius: 0; margin: 0; width: 100%; max-width: none; padding: 15mm; }
        }
    </style>
</head>
<body>

    <div id="cv">

        <h1>Mostafa Ali Hasan</h1>
        <div class="subtitle">Senior Software Engineer &amp; Team Lead | Full Stack &amp; Backend (Node.js, NestJS, Go, React)</div>

        <div class="contact-info">
            <a href="mailto:mostafa1995hasan@gmail.com">mostafa1995hasan@gmail.com</a> | <a href="tel:+963930066629">+963 930 066 629</a> | <a href="https://www.linkedin.com/in/mostafa-hasan-972aa93b4">linkedin.com/in/mostafa-hasan-972aa93b4</a><br>
            <a href="https://mostafa-ali-hasan.vercel.app/">mostafa-ali-hasan.vercel.app</a> | Syria (UTC+3) | Open to relocation and remote work | Available immediately
        </div>

        <h2>Professional Summary</h2>
        <p>Senior Software Engineer with ${years}+ years of full-stack experience building scalable microservices, multi-tenant SaaS platforms and high-performance backends with Node.js (NestJS), Go (Golang), TypeScript, React and Next.js. Also skilled in business analysis (requirements, user stories, process mapping) and in the maintenance and modernization of live production systems. Led a team of 5+ engineers and has delivered blockchain, e-commerce, tourism and enterprise applications for remote teams in Germany, the UAE and Turkey since 2018.</p>

        <h2>Skills</h2>
        <div class="skills-line"><strong>Languages:</strong> JavaScript (ES6+), TypeScript, Go (Golang), Java, SQL</div>
        <div class="skills-line"><strong>Backend &amp; APIs:</strong> Node.js, NestJS, Express.js, Spring Boot, Prisma ORM, RESTful APIs, GraphQL, WebSockets, RabbitMQ, Swagger/OpenAPI, Postman</div>
        <div class="skills-line"><strong>Frontend:</strong> React.js, Next.js, Tailwind CSS, Responsive Design</div>
        <div class="skills-line"><strong>Databases:</strong> PostgreSQL, MySQL, MongoDB, Oracle, Redis, Elasticsearch</div>
        <div class="skills-line"><strong>Cloud &amp; DevOps:</strong> AWS (EC2, S3, Lambda), Docker, Kubernetes, CI/CD (GitHub Actions, GitLab CI), Git, Linux, System Administration, Networking Fundamentals, Vercel, Cloudflare</div>
        <div class="skills-line"><strong>Architecture &amp; Quality:</strong> System Design, Microservices, Event-Driven Architecture, Multi-Tenant SaaS, Row-Level Security, Caching, Performance Optimization, Unit &amp; Integration Testing</div>
        <div class="skills-line"><strong>Business Analysis:</strong> Requirements Gathering &amp; Elicitation, Stakeholder Workshops, Business Process Mapping, User Stories &amp; Acceptance Criteria, Functional Specifications, Gap Analysis, UAT Support</div>
        <div class="skills-line"><strong>Systems Maintenance:</strong> Production Support, Troubleshooting &amp; Root Cause Analysis, Bug Fixing, Refactoring, Legacy System Modernization, Dependency &amp; Security Updates, Monitoring</div>
        <div class="skills-line"><strong>Blockchain &amp; AI:</strong> Solidity, Smart Contracts, Web3.js, Hardhat, AI Agents for Workflow Automation (GitHub, Notion)</div>
        <div class="skills-line"><strong>Leadership &amp; Tools:</strong> Team Leadership, Agile/Scrum, Sprint Planning, Code Reviews, Project Management, Client Communication, Jira, Trello, Google Analytics, SEO &amp; Digital Marketing, MS Office, Google Workspace</div>

        <h2>Professional Experience</h2>

        <div class="row"><h3>Senior Full Stack JavaScript Developer</h3><span class="date">Apr 2026 – Present</span></div>
        <div class="company"><strong>L-One Systems GmbH</strong> | Germany (Remote)</div>
        <ul>
            <li>Architect and deliver production-grade multi-tenant SaaS applications: React frontends and NestJS backends with PostgreSQL, Prisma ORM and Redis caching for real-time performance.</li>
            <li>Design tenant-isolated data models and row-level security, keeping data separate for thousands of users.</li>
            <li>Perform business analysis with clients and stakeholders: gather requirements, map business processes and workflows, and turn them into user stories, acceptance criteria and technical specifications.</li>
            <li>Handle systems maintenance for live production applications: monitor and troubleshoot incidents, trace root causes, fix defects, refactor and modernize legacy modules, and apply dependency and security updates.</li>
            <li>Automate the development lifecycle with AI agents connected to GitHub and Notion for pull-request reviews, changelog generation, task management and documentation.</li>
            <li>Champion modular, testable code across the monorepo with a focus on reliability, security and performance, taking features from idea to production faster.</li>
        </ul>

        <div class="row"><h3>Senior Software Engineer</h3><span class="date">Apr 2024 – Apr 2026</span></div>
        <div class="company"><strong>LARSA Technologies</strong> | Dubai, UAE (Remote)</div>
        <ul>
            <li>Delivered full-stack enterprise applications with a focus on backend architecture in Node.js and Go.</li>
            <li>Architected scalable multi-tenant microservices for competition management, awards and blockchain platforms, with isolated data, configuration and customization per tenant.</li>
            <li>Built RESTful APIs and backend services for a blockchain education platform serving thousands of users.</li>
            <li>Engineered backend infrastructure for tourism and ride-hailing platforms with real-time processing.</li>
            <li>Developed admin dashboards and frontend interfaces with React and Next.js.</li>
            <li>Optimized database performance and implemented Redis caching strategies for high-traffic applications.</li>
        </ul>

        <div class="row"><h3>Senior Full Stack Engineer &amp; Team Lead</h3><span class="date">Mar 2021 – Apr 2024</span></div>
        <div class="company"><strong>Ramaaz Tech</strong> | Istanbul, Turkey (Remote)</div>
        <ul>
            <li>Led a development team of 5+ engineers, running code reviews and sprint planning.</li>
            <li>Improved system performance by 40% through optimization and performance-critical services written in Go.</li>
            <li>Architected full-stack applications with Node.js, Go (Golang), React and Next.js, including Go backend services for high-performance, concurrent processing.</li>
            <li>Architected an event-driven e-commerce platform on microservices with RabbitMQ, MongoDB and Oracle.</li>
            <li>Built the W2 blockchain education platform with Node.js and Go, featuring interactive learning modules and real-time blockchain data integration.</li>
            <li>Developed blockchain solutions with Solidity smart contracts.</li>
            <li>Managed AWS deployments and CI/CD pipelines.</li>
        </ul>

        <div class="row"><h3>Full Stack Engineer</h3><span class="date">Aug 2018 – Mar 2021</span></div>
        <div class="company"><strong>Abraa.com</strong> | Remote</div>
        <ul>
            <li>Built full-stack features for Abraa.com, a MENA e-commerce marketplace, from concept to deployment with React, Node.js, Express.js and MongoDB.</li>
            <li>Worked on the product catalog, RFQ (request for quotation) system and multi-language support; integrated third-party APIs and payment gateways.</li>
            <li>Designed database schemas and optimized queries.</li>
        </ul>

        <h2>Key Projects</h2>

        <div class="row"><div class="project-title">Neargami Platform</div><a class="link" href="https://www.neargami.com/">neargami.com</a></div>
        <p>Interactive, responsive web platform built with React, Next.js, TypeScript and Tailwind CSS.</p>

        <div class="row"><div class="project-title">HA Government Portal &amp; Competition Management System <span class="role">| Backend Engineer</span></div><a class="link" href="https://www.ha.ae/en">ha.ae</a></div>
        <p>Government competition and awards system on a scalable Node.js and Go microservices architecture, with real-time scoring, automated award distribution and enterprise-grade security.</p>

        <div class="row"><div class="project-title">Imkan – Enterprise Tourism &amp; Business Platform <span class="role">| Backend Engineer</span></div></div>
        <p>Enterprise microservices platform (Node.js, MongoDB) with tourism booking, email service, CRM, HR management, marketing automation, file service and RBAC user management.</p>

        <div class="project-title">Drive – Cloud Storage &amp; File Management System</div>
        <p>Google Drive-style cloud storage built with Go (Golang): hierarchical folders, file upload and download, advanced search, sharing and permissions.</p>

        <div class="project-title">Enterprise ERP System</div>
        <p>NestJS microservices ERP with email management, CRM, authentication, file management and configuration.</p>

        <h2>Education</h2>
        <div class="row"><div><strong>Bachelor's Degree in Informatics Engineering</strong> | Aleppo University, Syria</div><span class="date">2019</span></div>

        <h2>Languages</h2>
        <p>English (Fluent) | Arabic (Native) | German (A1) | French (A1)</p>

    </div>

</body>
</html>`;
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(generateResumeHTML());
      printWindow.document.close();
      const doPrint = () => {
        printWindow.focus();
        printWindow.print();
      };
      // With no external scripts the document may already be loaded here.
      if (printWindow.document.readyState === "complete") doPrint();
      else printWindow.addEventListener("load", doPrint, { once: true });
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-0 backdrop-blur-sm sm:p-4"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[100dvh] w-full max-w-5xl flex-col overflow-hidden rounded-none bg-white shadow-2xl dark:bg-slate-900 sm:h-[94vh] sm:rounded-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-gray-200 p-3 dark:border-slate-700 sm:p-4">
              <h2 id={titleId} className="truncate text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
                Resume / CV
              </h2>
              <div className="flex shrink-0 items-center space-x-1.5 sm:space-x-2">
                <a
                  href={RESUME_PDF}
                  download="Mostafa_Ali_Hasan_Resume_2026.pdf"
                  className="inline-flex items-center space-x-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-primary-dark dark:text-slate-950 dark:hover:bg-blue-300 sm:px-4"
                  aria-label="Download Resume (PDF)"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center space-x-2 rounded-lg bg-gray-200 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-300 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600 sm:px-4"
                  aria-label="Print Resume"
                >
                  <Printer className="h-4 w-4" />
                  <span className="hidden sm:inline">Print</span>
                </button>
                <button
                  ref={closeRef}
                  onClick={onClose}
                  className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-slate-800 dark:hover:text-gray-200"
                  aria-label="Close Resume"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-hidden bg-[#eef1f5]">
              <iframe
                srcDoc={generateResumeHTML()}
                className="h-full w-full border-0"
                title="Resume Preview"
                onLoad={handleFrameLoad}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

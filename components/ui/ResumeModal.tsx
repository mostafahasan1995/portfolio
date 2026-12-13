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
        <div class="subtitle">Senior Full Stack Engineer | Node.js, NestJS, Go, React, Next.js | Multi-Tenant SaaS</div>

        <div class="contact-info">
            <a href="mailto:mostafa1995hasan@gmail.com">mostafa1995hasan@gmail.com</a> | <a href="tel:+963930066629">+963 930 066 629</a> | <a href="https://linkedin.com/in/mostafa-hasan-972aa93b4">linkedin.com/in/mostafa-hasan-972aa93b4</a><br>
            <a href="https://github.com/mostafahasan1995">github.com/mostafahasan1995</a> | <a href="https://mostafa-ali-hasan.vercel.app">mostafa-ali-hasan.vercel.app</a> | Syria (UTC+3)<br>
            Open to relocation | Available now
        </div>

        <h2>Summary</h2>
        <p>Senior full stack engineer with ${years}+ years taking products from analysis and design to build, testing and deployment. Strong on the backend with Node.js (NestJS), Go and TypeScript on PostgreSQL, MongoDB and Redis, and on the frontend with React and Next.js, including Arabic and English (RTL) interfaces. Today I build and run a multi-tenant SaaS that serves 20+ business customers in production. Before that I shipped platforms for clients across the UAE and the Gulf, including an international awards and judging platform for 500+ contestants per season, a restaurant chain with 14+ branches and a medical group with 5+ branches. I back my work with automated tests and CI/CD, led a team of 5+ engineers, and work directly with clients from the first workshop to release.</p>

        <h2>Skills</h2>
        <div class="skills-line"><strong>Backend:</strong> Node.js, NestJS, Express, Go (Golang), TypeScript, REST, GraphQL, WebSockets / Socket.IO, RabbitMQ, Prisma ORM</div>
        <div class="skills-line"><strong>Frontend:</strong> React, Next.js, TypeScript, Tailwind CSS, TanStack Query, responsive and RTL (Arabic / English) interfaces, admin dashboards, Figma to code</div>
        <div class="skills-line"><strong>Data &amp; architecture:</strong> PostgreSQL (row-level security), Redis (caching, Lua scripts), MongoDB, Elasticsearch; multi-tenant SaaS, microservices, event-driven design, outbox pattern</div>
        <div class="skills-line"><strong>Security:</strong> OAuth2 / OpenID Connect, JWT with refresh rotation, RBAC, OWASP Top 10, rate limiting, HMAC webhooks</div>
        <div class="skills-line"><strong>Testing &amp; delivery:</strong> Jest, Vitest, integration tests (Testcontainers), Playwright end-to-end, Docker, CI/CD (GitHub Actions, GitLab CI), AWS, Linux, Nginx</div>
        <div class="skills-line"><strong>Product &amp; process:</strong> Requirements workshops, user stories and acceptance criteria, Agile/Scrum, code review, Jira, AI agents for engineering workflows; also C# / .NET, Solidity</div>

        <h2>Experience</h2>

        <div class="row"><h3>Senior Full Stack JavaScript Developer</h3><span class="date">Apr 2026 – Present</span></div>
        <div class="company"><strong>L-One Systems GmbH</strong> | Germany (Remote)</div>
        <ul>
            <li><strong>Instapro:</strong> build and run a multi-tenant SaaS for manufacturers and auto-parts businesses, live for 20+ business customers. Each customer gets its own React dashboard for parts, maintenance, repairs and users.</li>
            <li>Designed tenant-isolated data models with PostgreSQL row-level security, on a NestJS, Prisma and Redis backend.</li>
            <li>Run requirements workshops with customers and turn them into user stories with acceptance criteria; own features from design to release, and production support from incident to root cause and fix.</li>
            <li>Built AI agents connected to GitHub and Notion that automate pull-request reviews, changelogs and documentation.</li>
        </ul>

        <div class="row"><h3>Senior Software Engineer</h3><span class="date">Apr 2024 – Apr 2026</span></div>
        <div class="company"><strong>LARSA Technologies</strong> | Dubai, UAE (Remote)</div>
        <p>Built client platforms on the company's ERP, with Node.js and Go microservices, MongoDB and Redis, and React / Next.js dashboards:</p>
        <ul>
            <li><strong>Hamdan Award (ha.ae):</strong> international competition and judging platform for 500+ contestants per season (students, teachers and schools), with real-time scoring and automated award workflows.</li>
            <li><strong>Laffah restaurants:</strong> platform for a UAE restaurant chain with 14+ branches and a growing user base.</li>
            <li><strong>Medical group:</strong> medical services and appointment booking for 5+ branches in the UAE.</li>
            <li><strong>Gulf education platform:</strong> web platform, admin dashboard and mobile-app backend for learners across the GCC.</li>
            <li><strong>Imkan (imkan.larsa.io):</strong> tourism, trips and hotel booking platform.</li>
            <li>Worked directly with client stakeholders on requirements, demos and UAT; tuned databases and added Redis caching for high-traffic services.</li>
        </ul>

        <div class="row"><h3>Senior Full Stack Engineer &amp; Team Lead</h3><span class="date">Mar 2021 – Apr 2024</span></div>
        <div class="company"><strong>Ramaaz Tech</strong> | Istanbul, Turkey (Remote)</div>
        <ul>
            <li>Led a team of 5+ engineers: sprint planning, priorities and code reviews.</li>
            <li><strong>B2B e-commerce marketplace:</strong> event-driven microservices (RabbitMQ, MongoDB, Oracle) for businesses trading across Turkey, Syria, Lebanon, Iraq and the UAE.</li>
            <li><strong>Neargami (neargami.com):</strong> blockchain education platform; built the responsive Next.js frontend and the TypeScript API with Prisma and Docker.</li>
            <li><strong>Real-estate tokenization:</strong> platform selling property shares online as NFTs (NestJS, Nx).</li>
            <li>Improved system performance by 40% by moving performance-critical services to Go; managed AWS deployments and CI/CD.</li>
        </ul>

        <div class="row"><h3>Freelance Full Stack Engineer (Contract)</h3><span class="date">Oct 2026 – Present</span></div>
        <div class="company"><strong>Startech, Titan Fit gym and own products</strong> | Remote</div>
        <ul>
            <li><strong>Live auction platforms for Startech (abuaobaied.com, Qawafel):</strong> websites and dashboards (Next.js, React) over a NestJS real-time bidding backend, where bids are accepted atomically in Redis Lua scripts. Fixed lost bids with an outbox that writes every accepted bid to the database idempotently (110 Jest and 32 Lua tests).</li>
            <li><strong>With U for Startech (booking platform):</strong> Next.js web and admin apps in Arabic and English, built from Figma designs, on a NestJS, Prisma and PostgreSQL backend; found and fixed API leaks of private owner data; Playwright end-to-end tests on GitHub Actions. Also delivering Sham Key and Fursan.</li>
            <li><strong>TitanFit for Titan Fit gym (independent client, delivered Dec 2026):</strong> gym management system, a small ERP for members, check-in, cafeteria, staff and payroll: .NET API and PostgreSQL with offline-first desktop apps that sync; 1,000+ unit and 120+ integration tests, Windows installers.</li>
            <li><strong>Multi-tenant store platform (own product):</strong> each business runs its own Telegram bot and mini app, with staff approval flows, a status machine with an audit ledger, and a role-based React console (NestJS, PostgreSQL, Redis).</li>
        </ul>

        <div class="row"><h3>Junior Full Stack Engineer</h3><span class="date">Aug 2018 – Mar 2021</span></div>
        <div class="company"><strong>Abraa.com</strong> | Remote</div>
        <ul>
            <li>Started as a trainee. Built a recommendation feature that ranks product suggestions from each user's preferences on every store visit.</li>
            <li>Built marketplace features with React, Node.js, Express and MongoDB: product catalog, RFQ (request for quotation) and multi-language support; integrated payment gateways.</li>
        </ul>

        <h2>Education</h2>
        <div class="row"><div><strong>Master's Degree in Informatics Engineering</strong> | Aleppo University, Syria</div><span class="date">2024</span></div>
        <div class="row" style="margin-top:6px"><div><strong>Bachelor's Degree in Informatics Engineering</strong> | Aleppo University, Syria</div><span class="date">2019</span></div>

        <h2>Languages</h2>
        <p>English (Fluent, full professional) | Arabic (Native) | German (A1) | French (A1)</p>

        <p style="color:#666;margin-top:12px">References available on request.</p>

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

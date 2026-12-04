"use client";

import { ComponentType } from "react";
import { personal } from "@/data";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Mail, Linkedin, Github, MapPin, Languages } from "lucide-react";
import { SiWhatsapp, SiTelegram } from "react-icons/si";

type IconCmp = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

interface Channel {
  label: string;
  detail: string;
  href: string;
  icon: IconCmp;
  /** Icon tile colours. */
  tile: string;
  external: boolean;
  /** Grid placement so the five cards form two balanced rows. */
  span: string;
}

const channels: Channel[] = [
  {
    label: "WhatsApp",
    detail: personal.phone.primary,
    href: personal.whatsapp,
    icon: SiWhatsapp,
    tile: "bg-[#25D366]/15 text-[#128C7E] dark:text-[#25D366]",
    external: true,
    span: "lg:col-span-2",
  },
  {
    label: "Telegram",
    detail: `@${personal.telegram.split("/").pop()}`,
    href: personal.telegram,
    icon: SiTelegram,
    tile: "bg-[#26A5E4]/15 text-[#1C88C2] dark:text-[#26A5E4]",
    external: true,
    span: "lg:col-span-2",
  },
  {
    label: "Email",
    detail: personal.email,
    href: `mailto:${personal.email}`,
    icon: Mail,
    tile: "bg-primary/10 text-primary dark:bg-primary-dark/20 dark:text-primary-dark",
    external: false,
    span: "sm:col-span-2 lg:col-span-2",
  },
  {
    label: "LinkedIn",
    detail: "mostafa-hasan-972aa93b4",
    href: personal.linkedin,
    icon: Linkedin,
    tile: "bg-[#0A66C2]/15 text-[#0A66C2] dark:text-[#5aa1f0]",
    external: true,
    span: "lg:col-span-3",
  },
  {
    label: "GitHub",
    detail: personal.github.replace("https://github.com/", ""),
    href: personal.github,
    icon: Github,
    tile: "bg-gray-900/10 text-gray-900 dark:bg-white/10 dark:text-white",
    external: true,
    span: "lg:col-span-3",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-14 sm:py-20 bg-gray-100/60 dark:bg-slate-900/60 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            Get In Touch
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="w-20 h-1 bg-primary dark:bg-primary-dark mx-auto mb-8"></div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5 text-sm font-medium text-green-800 dark:bg-green-900/40 dark:text-green-300">
              <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
              {personal.availability}
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              Reach me directly on any channel below for roles, freelance projects or collaborations.
              WhatsApp and Telegram get the fastest reply.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {channels.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.label} className={c.span}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full items-center gap-4 rounded-xl bg-white p-5 shadow-md ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:bg-slate-800 dark:ring-white/10 dark:focus-visible:ring-primary-dark"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${c.tile}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold text-gray-900 transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-primary-dark">
                        {c.label}
                      </span>
                      <span className="block break-all text-sm text-gray-600 dark:text-gray-400">
                        {c.detail}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-gray-700 dark:text-gray-300 sm:flex-row sm:gap-8">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary dark:text-primary-dark" aria-hidden="true" />
              {personal.location}
            </span>
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <Languages className="h-4 w-4 text-primary dark:text-primary-dark" aria-hidden="true" />
              {personal.languages.map((l, i) => (
                <span key={l.name}>
                  {l.name} ({l.level}){i < personal.languages.length - 1 ? " ·" : ""}
                </span>
              ))}
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

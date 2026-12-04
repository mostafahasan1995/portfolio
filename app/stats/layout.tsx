import type { Metadata } from "next";

// /stats is a private dashboard (its page is a client component, so the
// metadata lives here): keep it out of search results.
export const metadata: Metadata = {
  title: "Private Analytics",
  robots: { index: false, follow: false },
};

export default function StatsLayout({ children }: { children: React.ReactNode }) {
  return children;
}

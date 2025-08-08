"use client";

import Head from "next/head";
import { usePathname } from "next/navigation";

/**
 * Meta component - switches metadata based on the current pathname.
 * Add/adjust cases as needed for your routes.
 */
export default function Meta() {
  const pathname = usePathname() || "/";

  // Default meta
  let meta = {
    title: "CourtCalendar.ng",
    description: "CourtCalendar — manage court schedules and hearings.",
  };

  // Switch-case style: use boolean expressions in switch(true)
  switch (true) {
    case pathname === "/":
      meta = {
        title: "CourtCalendar — Home",
        description: "View upcoming schedules and manage court events.",
        url: "https://courtcalendar.ng/",
        image: "/og-home.png",
      };
      break;

    case pathname.startsWith("/about"):
      meta = {
        title: "About CourtCalendar",
        description: "About CourtCalendar — mission and team.",
        url: "https://courtcalendar.ng/about",
        image: "/og-about.png",
      };
      break;

    case pathname.startsWith("/cases"):
      // e.g. /cases or /cases/123
      meta = {
        title: "Cases — CourtCalendar",
        description: "Browse and search court cases.",
        url: "https://courtcalendar.ng" + pathname,
        image: "/og-cases.png",
      };
      break;

    case /^\/case\/\d+/.test(pathname):
      // route like /case/123 (numeric id)
      meta = {
        title: "Case details — CourtCalendar",
        description: "Detailed view of the case and next hearing dates.",
        url: "https://courtcalendar.ng" + pathname,
        image: "/og-case.png",
      };
      break;

    case pathname.startsWith("/dashboard"):
      meta = {
        title: "Dashboard — CourtCalendar",
        description:
          "Your dashboard — upcoming hearings, tasks and notifications.",
        url: "https://courtcalendar.ng" + pathname,
        image: "/og-dashboard.png",
      };
      break;

    default:
      // fallback stays as default above (or change here)
      break;
  }

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />

      {/* Open Graph */}
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.url} />
      <meta property="og:image" content={meta.image} />
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={meta.image} />
    </Head>
  );
}

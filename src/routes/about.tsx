import { createFileRoute } from "@tanstack/react-router";

import { AboutPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About WAFFOGAD | Our Purpose and Values" },
      { name: "description", content: "Learn about WAFFOGAD’s purpose, values, and commitment to conscious communities and sustainable development." },
      { property: "og:title", content: "About WAFFOGAD | Our Purpose and Values" },
      { property: "og:description", content: "Learn about WAFFOGAD’s purpose, values, and commitment to conscious communities and sustainable development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return <SiteLayout><AboutPage /></SiteLayout>;
}
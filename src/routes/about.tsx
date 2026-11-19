import { createFileRoute } from "@tanstack/react-router";

import { AboutPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About MDRF | Our Purpose and Values" },
      { name: "description", content: "Learn about the Michael Dato Relief Foundation — our purpose, values, and commitment to empowering the less privileged through skills and education." },
      { property: "og:title", content: "About MDRF | Our Purpose and Values" },
      { property: "og:description", content: "Learn about the Michael Dato Relief Foundation — our purpose, values, and commitment to empowering the less privileged through skills and education." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return <SiteLayout><AboutPage /></SiteLayout>;
}

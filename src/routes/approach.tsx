import { createFileRoute } from "@tanstack/react-router";

import { ApproachPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: "Our Approach | MDRF" },
      { name: "description", content: "See how MDRF identifies those in need, equips them with skills, keeps children in school, builds self-reliance, and sustains lasting impact." },
      { property: "og:title", content: "Our Approach | MDRF" },
      { property: "og:description", content: "See how MDRF identifies those in need, equips them with skills, keeps children in school, builds self-reliance, and sustains lasting impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApproachRoute,
});

function ApproachRoute() {
  return <SiteLayout><ApproachPage /></SiteLayout>;
}

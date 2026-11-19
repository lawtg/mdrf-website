import { createFileRoute } from "@tanstack/react-router";

import { PartnershipsPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/partnerships")({
  head: () => ({
    meta: [
      { title: "Partnerships | Work With MDRF" },
      { name: "description", content: "Explore opportunities to partner with the Michael Dato Relief Foundation to empower widows, orphans, and vulnerable communities through skills and education." },
      { property: "og:title", content: "Partnerships | Work With MDRF" },
      { property: "og:description", content: "Explore opportunities to partner with the Michael Dato Relief Foundation to empower widows, orphans, and vulnerable communities through skills and education." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartnershipsRoute,
});

function PartnershipsRoute() {
  return <SiteLayout><PartnershipsPage /></SiteLayout>;
}

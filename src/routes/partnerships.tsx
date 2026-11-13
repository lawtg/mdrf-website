import { createFileRoute } from "@tanstack/react-router";

import { PartnershipsPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/partnerships")({
  head: () => ({
    meta: [
      { title: "Partnerships | Work With WAFFOGAD" },
      { name: "description", content: "Explore opportunities to work with WAFFOGAD toward conscious communities, open governance, democracy, and sustainable development." },
      { property: "og:title", content: "Partnerships | Work With WAFFOGAD" },
      { property: "og:description", content: "Explore opportunities to work with WAFFOGAD toward conscious communities, open governance, democracy, and sustainable development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartnershipsRoute,
});

function PartnershipsRoute() {
  return <SiteLayout><PartnershipsPage /></SiteLayout>;
}
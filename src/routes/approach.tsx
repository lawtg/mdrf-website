import { createFileRoute } from "@tanstack/react-router";

import { ApproachPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: "Our Approach | WAFFOGAD" },
      { name: "description", content: "See how WAFFOGAD listens, engages through dialogue, builds partnerships, pursues systemic solutions, and promotes sustainable impact." },
      { property: "og:title", content: "Our Approach | WAFFOGAD" },
      { property: "og:description", content: "See how WAFFOGAD listens, engages through dialogue, builds partnerships, pursues systemic solutions, and promotes sustainable impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApproachRoute,
});

function ApproachRoute() {
  return <SiteLayout><ApproachPage /></SiteLayout>;
}
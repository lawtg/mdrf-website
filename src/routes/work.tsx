import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout, WorkPage } from "@/components/site/site";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Our Work | WAFFOGAD Focus Areas" },
      { name: "description", content: "Explore WAFFOGAD’s focus on open governance, democracy, and sustainable development." },
      { property: "og:title", content: "Our Work | WAFFOGAD Focus Areas" },
      { property: "og:description", content: "Explore WAFFOGAD’s focus on open governance, democracy, and sustainable development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkRoute,
});

function WorkRoute() {
  return <SiteLayout><WorkPage /></SiteLayout>;
}
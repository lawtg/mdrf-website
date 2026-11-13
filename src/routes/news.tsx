import { createFileRoute } from "@tanstack/react-router";

import { NewsPage, SiteLayout } from "@/components/site/site";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Insights | WAFFOGAD" },
      { name: "description", content: "News, insights, and perspectives from the Walad Foundation for Growth and Development." },
      { property: "og:title", content: "News & Insights | WAFFOGAD" },
      { property: "og:description", content: "News, insights, and perspectives from the Walad Foundation for Growth and Development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsRoute,
});

function NewsRoute() {
  return <SiteLayout><NewsPage /></SiteLayout>;
}